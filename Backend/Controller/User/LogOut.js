async function LogOut(req, res) {
  try {
    // Clear the 'token' cookie
    res.clearCookie("token", {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'strict',
    });

    // Send success response
    res.status(200).json({
      message: "Logout successfully",
      error: false,
      success: true,
      data: [],
    });
  } catch (err) {
    res.status(400).json({
      message: err.message || "Something went wrong during logout",
      error: true,
      success: false,
    });
  }
}

module.exports = LogOut;
