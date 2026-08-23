import ApiResponse from "../utility/ApiResponse.js";


export const logout = async (req, res) => {
  try {
    res.clearCookie("token", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
    });

    return res.status(200).json(
      new ApiResponse(200, "success", "Logout Successful", null)
    );
  } catch (error) {

    return res.status(500).json(new ApiResponse((500,"error","Error in logout"+ error.message ,null)))
      };
  }
;