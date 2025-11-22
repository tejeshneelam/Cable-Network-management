import Connection from '../models/Connection.js';
import Payment from '../models/Payment.js';
import User from '../models/User.js';

export const getAdminStats = async (req, res) => {
  const totalConnections = await Connection.countDocuments();
  const totalSTBs = await User.countDocuments({ role: 'customer' });
  const totalAmount = await Payment.aggregate([{ $group: { _id: null, total: { $sum: "$amount" } } }]);
  const lcoCount = await User.countDocuments({ role: 'lco' });
  const cable = await Connection.countDocuments({ type: 'cable' });
  const internet = await Connection.countDocuments({ type: 'internet' });

  res.json({
    totalConnections,
    totalSTBs,
    totalAmount: totalAmount[0]?.total || 0,
    lcoCount,
    cable,
    internet,
  });
};

export const getRecentPayments = async (req, res) => {
  const payments = await Payment.find().sort({ date: -1 }).limit(10).populate('userId');
  res.json(payments);
};
