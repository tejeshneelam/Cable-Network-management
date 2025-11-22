import User from '../models/User.js';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

// Signup
export const signup = async (req, res) => {
  try {
    const { name, phone, setupBoxId, password, role } = req.body;

    // Check if user already exists (phone or setupBoxId must be unique)
    const existingUser = await User.findOne({ $or: [{ phone }, { setupBoxId }] });
    if (existingUser) {
      return res.status(400).json({ message: 'User already exists with this Phone or Setup Box ID' });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create new user
    const newUser = new User({
      name,
      phone,
      setupBoxId,
      password: hashedPassword,
      role
    });

    await newUser.save();
    res.status(201).json({ message: 'User registered successfully!' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Signup failed', error: error.message });
  }
};

// Login
export const login = async (req, res) => {
  try {
    const { phone, setupBoxId, password } = req.body;

    // Find user
    const user = await User.findOne({ phone, setupBoxId });
    if (!user) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    // Check password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    // Create token
    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: '1d' }
    );

    res.json({
      message: 'Login successful',
      token,
      role: user.role,
      name: user.name
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Login failed', error: error.message });
  }
};
