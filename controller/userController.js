const {
  successResponse,
  errorResponse,
} = require("../middleware/responseHandling");
const userModel = require("../model/userModel");

const createUser = async (req, res) => {
  try {
    const { name, email} = req.body;
    if (!name || !email )
      return errorResponse(res, "Missing required fields", 400);
    const user = await userModel.createUser({ name, email });
    return successResponse(res, "User created", user, 201);
  } catch (err) {
    return errorResponse(res, err.message || "Server error");
  }
};

const getUsers = async (req, res) => {
  try {
    const users = await userModel.getAllUsers();
    return successResponse(res, "Users fetched", users);
  } catch (err) {
    return errorResponse(res, err.message || "Server error");
  }
};

const getUser = async (req, res) => {
  try {
    const { id } = req.params;
    const user = await userModel.getUserById(id);
    if (!user) return errorResponse(res, "User not found", 404);
    return successResponse(res, "User fetched", user);
  } catch (err) {
    return errorResponse(res, err.message || "Server error");
  }
};



module.exports = {
  createUser,
  getUsers,
  getUser,
  
};
