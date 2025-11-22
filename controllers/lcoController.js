import User from '../models/User.js';
import Connection from '../models/Connection.js';
import Payment from '../models/Payment.js';
import bcrypt from 'bcrypt';

export const getCustomersByArea = async (req, res) => {
  const area = req.params.area;
  const users = await Connection.find({ area }).populate('userId');
  res.json(users);
};

export const addCustomer = async (req, res) => {
  const { name, phoneNumber, stbId, area, type } = req.body;
  const password = await bcrypt.hash("default123", 10);

  const user = await User.create({ name, phone: phoneNumber, setupBoxId: stbId, password });
  await Connection.create({ userId: user._id, area, type });

  res.status(201).json({ msg: "Customer Added" });
};

export const makePayment = async (req, res) => {
  const { userId, amount } = req.body;
  await Payment.create({ userId, amount, date: new Date() });
  res.status(201).json({ msg: "Payment recorded" });
};
