const bcrypt = require("bcryptjs");

const hashPassword = async (value) => bcrypt.hash(value, 10);
const comparePassword = async (value, hash) => bcrypt.compare(value, hash);

module.exports = { hashPassword, comparePassword };
