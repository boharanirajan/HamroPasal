// UploadImage.jsx

//  Use Vite environment variable style
const url = `https://api.cloudinary.com/v1_1/${import.meta.env.VITE_CLOUD_NAME_CLOUDINARY}/image/upload`;

const UploadImage = async (image) => {
    const formData = new FormData();
    formData.append('file', image);
    formData.append('upload_preset', 'HamroPasal_products'); // Make sure this preset exists in your Cloudinary

    try {
        const dataResponse = await fetch(url, {
            method: 'POST',
            body: formData
        });
        return await dataResponse.json();
    } catch (error) {
        console.error('Image upload failed:', error);
        throw error;
    }
};

export default UploadImage;
