const jwt = require('jsonwebtoken');

function generateTokenAndSetCookies(res, userId) {
  
  const token = jwt.sign({ id: userId }, process.env.TOKEN_SECRET_KEY, {
    expiresIn: '7d',
  });

  res.cookie('token', token, {
    httpOnly: true,
    maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
    secure: process.env.NODE_ENV === 'production',
    sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'strict',
  });

  return token; //
}

module.exports = generateTokenAndSetCookies;
