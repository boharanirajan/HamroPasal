const QueryModel = require("../../models/QueryModel");

async function deleteQuery(req, res) {
  try {
    const { id } = req.params;
    const deletedQuery = await QueryModel.findByIdAndDelete(id);

    if (!deletedQuery) {
      return res.status(404).json({
        success: false,
        message: "Query not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Query deleted successfully",
    });
  } catch (error) {
    console.error("Error deleting query:", error);
    res.status(500).json({
      success: false,
      message: "Failed to delete query",
    });
  }
}
module.exports=deleteQuery;
