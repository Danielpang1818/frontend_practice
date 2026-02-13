import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  age: { type: Number, required: true },
  gender: String,
  phone: String,
  address: String,
  username: String,
  password: { type: String, required: false } 
});

const User = mongoose.model('User', userSchema);

export default User; 