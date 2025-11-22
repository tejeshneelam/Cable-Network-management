import mongoose from 'mongoose';

const connectionSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  area: String,
  type: String
});

export default mongoose.model('Connection', connectionSchema);
