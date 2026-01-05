const QueryModel = require("../../models/QueryModel");



async function getUserQueries(req, res) {
  try {
    const allQueries = await QueryModel.find().sort({ submittedAt: -1 });
    res.status(200).json({
      success: true,
      message: "User queries fetched successfully",
      data: allQueries
    });
  } catch (error) {
    console.error("Error fetching queries:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch user queries",
    });
  }
}


module.exports = getUserQueries;