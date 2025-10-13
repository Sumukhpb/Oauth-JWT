const { generateToken } = require("../utils/jwtUtils");

const handleOAuthSuccess = (req, res) => {
  const user = req.user;
  const token = generateToken(user);

  res.json({
    success: true,
    token,
    user,
  });
};

module.exports = { handleOAuthSuccess };
