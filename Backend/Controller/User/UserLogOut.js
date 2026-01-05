// In your controller file
async function UserLogOut(req, res) {
    try {
        res.clearCookie("token");
        res.status(200).json({
            message: "Logout successfully",
            error: false,
            success: true,
            data: [],
        });
    } catch (err) {
        res.status(400).json({
            message: err.message || err,
            error: true,
            success: false,
        });
    }
}

module.exports = UserLogOut;
