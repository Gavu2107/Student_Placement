const { registerStudent, registerCompany, login } = require("../services/auth.service");
const { findUserById } = require("../models/user.model");
const { ApiResponse } = require("../utils/ApiResponse");

const registerStudentController = async (req, res) => {
  const data = await registerStudent(req.body);
  res.status(201).json(new ApiResponse("Student registered successfully", data));
};

const registerCompanyController = async (req, res) => {
  const data = await registerCompany(req.body);
  res.status(201).json(new ApiResponse("Company registered successfully", data));
};

const loginController = async (req, res) => {
  const data = await login(req.body);
  res.status(200).json(new ApiResponse("Login successful", data));
};

const meController = async (req, res) => {
  const user = await findUserById(req.user.userId);
  res.status(200).json(new ApiResponse("User fetched successfully", user));
};

module.exports = {
  registerStudentController,
  registerCompanyController,
  loginController,
  meController
};
