const productModel = require('../../models/ProductModel');
const Order = require("../../models/OrderModel"); // Correct import
const natural = require('natural');
const stopwords = require('stopwords').english;


//TF-IDF=Term Frequency-Inverse Document Frequency
//It is a text analysis technique used to measure how important a word is in a document
//  compared to a collection of documents.
// 1.Team  frequency: How many times a word appears in a document.
// TF=Number of times term t appears in document d/total number of term in d.
//2. Inverse Document Frequency (IDF):Measures how rare or unique a word is across all documents.
//

class ContentBasedRecommender {
    constructor() {
        // TF-IDF instance for calculating term importance
        this.tfidf = new natural.TfIdf();
        // Tokenizer to split sentences into words
        this.tokenizer = new natural.WordTokenizer();
    }

    /* ================= TEXT PREPROCESSING ================= */
    // Clean text: lowercase, remove symbols, extra spaces
    preprocessText(text) {
        if (!text) return '';
        return text
            .toLowerCase()   //// Convert to lowercase
            .replace(/[^\w\s]/g, ' ')  // Remove punctuation
            .replace(/\s+/g, ' ') // Remove extra spaces
            .trim();   // Trim spaces
    }
           // Convert text into meaningful words
    tokenize(text) {
        return this.tokenizer   // Split into words
            .tokenize(text)
            .filter(token => token.length > 2 // Remove short words
                 && !stopwords.includes(token));   // Remove stopwords
    }
 // Extract important text features from product
    extractTextFeatures(product) {
        return [
            ...this.tokenize(this.preprocessText(product.brandName)),
            ...this.tokenize(this.preprocessText(product.description))
        ];
    }

    /* ================= NUMERIC NORMALIZATION ================= */
    //Normalization converts values into a common scale (0–1) so
    //  different features like price and rating can be compared fairly.
    normalize(value, min, max) {
        if (max === min) return 0;
        return (value - min) / (max - min);
    }

    /* ================= BUILD TF-IDF ================= */
    async buildTFIDF() {
        const products = await productModel.find({});
        //Clears any previous TF-IDF data and creates a new TF-IDF model.
        this.tfidf = new natural.TfIdf();
        products.forEach(product => {
            const text = this.extractTextFeatures(product).join(' ');
            //Adds the product text to the TF-IDF model
            // Uses product ID as document identifier
            this.tfidf.addDocument(text, product._id.toString());
        });
    }

    /* ================= COSINE SIMILARITY ================= */
   // Function to calculate cosine similarity between two vectors
   // (used to measure how similar two products are).
    cosineSimilarity(vecA, vecB) {
        let dot = 0, magA = 0, magB = 0;
        for (const key in vecA) { dot += (vecA[key] || 0) * (vecB[key] || 0); magA += vecA[key] ** 2; }
        for (const key in vecB) { magB += vecB[key] ** 2; }
        if (magA === 0 || magB === 0) return 0;
        return dot / (Math.sqrt(magA) * Math.sqrt(magB));
    }

    /* ================= MAIN RECOMMENDATION ================= */
    //This code builds a TF-IDF vector for the selected product to 
    // measure similarity with other products.
    async getSimilarProducts(userId, productId, limit = 5) {
        if (this.tfidf.documents.length === 0) await this.buildTFIDF();

        const products = await productModel.find({});
        const targetProduct = products.find(p => p._id.toString() === productId);
        if (!targetProduct) throw new Error("Product not found");

        // Build target TF-IDF vector
        const targetVector = {};
        const targetFeatures = this.extractTextFeatures(targetProduct);
        targetFeatures.forEach(feature => {
            this.tfidf.tfidfs(feature, (i, value) => {
                if (this.tfidf.documents[i].__key === productId) targetVector[feature] = value;
            });
        });

        // Min/max for normalization
       // This code finds the minimum and maximum price and rating values so they can be 
        // normalized to a 0–1 range for fair similarity comparison.
        const prices = products.map(p => p.sellingPrice);
        const ratings = products.map(p => p.rating || 0);
        const minPrice = Math.min(...prices), maxPrice = Math.max(...prices);
        const minRating = Math.min(...ratings), maxRating = Math.max(...ratings);

        // Fetch previous orders of user (completed only)
        const userOrders = await Order.find({ user: userId, paymentStatus: 'completed' });
        const previouslyBoughtIds = userOrders.flatMap(order =>
            order.cartItems.map(item => item.productId.toString())
        );

        const recommendations = [];

        for (let i = 0; i < this.tfidf.documents.length; i++) {
            const docId = this.tfidf.documents[i].__key;
            if (docId === productId) continue;

            const product = products.find(p => p._id.toString() === docId);

            // TF-IDF vector
            const productVector = {};
            //For every word in the target product
            // Get its TF-IDF value in the current product
            // Builds comparable vectors
            Object.keys(targetVector).forEach(feature => {
                productVector[feature] = this.tfidf.tfidf(feature, i);
            });
                //Measures similarity of brand + description text.
            const textSimilarity = this.cosineSimilarity(targetVector, productVector);
           //Normalizes ratings to 0–1
           // Smaller difference = higher similarity
           // Output range: 0 to 1
            const ratingSimilarity = 1 - Math.abs(
                this.normalize(targetProduct.rating || 0, minRating, maxRating) -
                this.normalize(product.rating || 0, minRating, maxRating)
            );
            // price similariy 
            //Normalizes price values
            // Products with similar prices score higher
            const priceSimilarity = 1 - Math.abs(
                this.normalize(targetProduct.sellingPrice, minPrice, maxPrice) -
                this.normalize(product.sellingPrice, minPrice, maxPrice)
            );

            // Priority weights:
            // 1. Previous booking = 35% boost
            // 2. Rating similarity = 30%
            // 3. Price similarity = 15%
            // 4. Text similarity = 10%
            const previousBuyBoost = previouslyBoughtIds.includes(product._id.toString()) ? 0.35 : 0;
            const finalScore = previousBuyBoost + (0.3 * ratingSimilarity) 
            + (0.15 * priceSimilarity) + (0.10 * textSimilarity);

            recommendations.push({ product, score: finalScore });
        }
//This code sorts products by similarity score, selects the top results,
//  and returns only the product data.
        return recommendations
            .sort((a, b) => b.score - a.score)
            .slice(0, limit)
            .map(item => item.product);
    }
}

/* ================= CONTROLLER ================= */
//This controller handles API requests, validates input, calls the recommendation engine, and returns similar products 
//to the frontend.
const recommender = new ContentBasedRecommender();

const getSimilarProducts = async (req, res) => {
    try {
        const { productId, userId } = req.body;

        if (!productId || !userId) {
            return res.status(400).json({ success: false, message: "Product ID and User ID are required" });
        }

        const products = await recommender.getSimilarProducts(userId, productId, 5);

        res.json({ success: true, data: products });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

module.exports = getSimilarProducts;
