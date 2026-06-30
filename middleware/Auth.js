const jwt = require("jsonwebtoken");

const getUserFromToken = (token) => {
  const actualToken = token.split(" ")[1];

  if (!actualToken) throw new Error("Token required");

  const decoded = jwt.verify(actualToken, process.env.JWT_SECRET);

  return decoded; // 👈 id + role + societyId
};

module.exports = getUserFromToken;
