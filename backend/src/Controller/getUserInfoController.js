import pool from "../Config/DBConfig.js";
import ApiResponse from "../utility/ApiResponse.js";

const getInfo = async (req, res) => {
  try {
    const userId = req.user.rows[0].id

    const response = await pool.query(
      "SELECT id, name, email, created_at FROM users WHERE id=$1",
      [userId]
    )

    if (response.rowCount === 0) {
      return res
        .status(404)
        .json(new ApiResponse(404, "error", "User not found", null))
    }

    return res
      .status(200)
      .json(new ApiResponse(200, "success", "User data fetched successfully", response.rows[0]))
  } catch (error) {
    return res
      .status(500)
      .json(new ApiResponse(500, "error", "Error fetching user data: " + error.message, null))
  }
}

export default getInfo
