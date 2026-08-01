export const logoutUser = async (req, res) => {
  try {
    res.clearCookie("token", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
    });

    return res.status(200).json({
      success: true,
      message:
        "Logout successful. Please remove the token from client storage.",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Server error while logging out",
      error: error.message,
    });
  }
};
