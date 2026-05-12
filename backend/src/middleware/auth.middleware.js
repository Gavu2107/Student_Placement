const { verifyToken } = require("../utils/jwt");
const { ApiError } = require("../utils/ApiError");
const { findUserById } = require("../models/user.model");

const authenticate = async (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return next(new ApiError(401, "Authentication token missing"));
  }

  const token = authHeader.split(" ")[1];

  try {
    const payload = verifyToken(token);
    const user = await findUserById(payload.userId);

    if (!user) {
      return next(new ApiError(401, "User account not found"));
    }

    if (!user.is_active) {
      return next(new ApiError(403, "Your account has been blocked. Please contact the administrator."));
    }

    req.user = payload;
    next();
  } catch (error) {
    next(new ApiError(401, "Invalid or expired token"));
  }
};

module.exports = { authenticate };
