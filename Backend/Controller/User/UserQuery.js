const QueryModel = require("../../models/QueryModel");

async function QueryController(req, res) {
  try {
    const { name, email, subject, message } = req.body;

    // Validate required fields
    if (!name || !email || !subject || !message) {
      return res.status(400).json({ error: "All fields are required" });
    }

    // Create and save the query
    const newQuery = new QueryModel({ name, email, subject, message });
    await newQuery.save();

    res.status(200).json({ message: "Query submitted successfully" });
  } catch (err) {
    //console.error("Submit Error:", err.message);
    res.status(500).json({ error: "Something went wrong" });
  }
}

module.exports = QueryController;
