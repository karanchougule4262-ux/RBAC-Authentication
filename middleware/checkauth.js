const jwt = require('jsonwebtoken');
const User = require('../models/user');  

exports.checkAuth = async (req, res, next) => {
  try {
    // 1. check header exists
    const authHeader = req.headers.authorization;
    if (!authHeader)
      return res.status(401).json({ message: 'Token is required' });

    // 2. extract token
    const token = authHeader.startsWith('Bearer ')
      ? authHeader.split(' ')[1]
      : authHeader;

    // 3. verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // 4. check user still exists + version matches
    const userData = await User.findById(decoded.id);  
    if (!userData)
      return res.status(401).json({ message: 'User no longer exists' });

    if (userData.version !== decoded.version)
      return res.status(401).json({ message: 'Session expired, please login again' });

    // 5. attach decoded user to request
    req.user = decoded;
    next();

  } catch (error) {
    console.error('Auth error:', error.message);
    return res.status(401).json({ message: 'Invalid or expired token' });
  }
};