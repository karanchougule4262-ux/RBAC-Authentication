const jwt = require('jsonwebtoken');
const User = require('../models/user');
const Role = require("../models/role");
const bcrypt = require('bcryptjs');

exports.register = async (req, res) => {
  try {
    const { name, email, password, mobileNumber, role } = req.body;

    // Check existing user
    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(400).json({
        message: "User already exists"
      });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Find role
    const userRole = await Role.findOne({ roleName: role });

    if (!userRole) {
      return res.status(404).json({
        message: "Role not found"
      });
    }

    // Save user
    const newUser = await User.create({
      name,
      email,
      password: hashedPassword,
      mobileNumber,
      role: userRole._id
    });

    res.status(201).json({
      message: "User registered successfully",
      data: newUser
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({
      message: "Internal Server Error"
    });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // fetch user + password + role + permissions
    const existingUser = await User
      .findOne({ email })
      .select('+password')
      .populate({
        path: 'role',
        populate: { path: 'permissions' }
      });

    if (!existingUser)
      return res.status(401).json({ message: 'Invalid email or password' });

    const isMatch = await bcrypt.compare(password, existingUser.password);
    if (!isMatch)
      return res.status(401).json({ message: 'Invalid email or password' });

    // role is now populated — use roleName not role
    const token = jwt.sign(
      {
        id: existingUser._id,
        version: existingUser.version,
        role: existingUser.role.roleName,
        permissions: existingUser.role.permissions.map(p => p.actionName)
      },
      process.env.JWT_SECRET,
      { expiresIn: '1h' }
    );

    res.status(200).json({
      message: 'Login successful',
      token
    });

  } catch (error) {
    console.error('Login error:', error.message);
    res.status(500).json({ message: 'Internal server error' });
  }
};