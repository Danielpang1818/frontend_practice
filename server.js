import express from 'express';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from './models/user.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static('public'));


mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('Connected to MongoDB Atlas'))
  .catch((err) => console.error('Could not connect to MongoDB:', err));

app.get('/users', async (req, res) => {
  try {
    const users = await User.find();
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

app.post('/add-user', async (req, res) => {
  try {
    const newUser = new User({
      name: req.body.name,
      age: req.body.age,
      gender: req.body.gender,
      phone: req.body.phone,
      address: req.body.address,
      username: req.body.username,
      password: req.body.password
    });

    await newUser.save();
    res.redirect('/'); 
  } catch (error) {
    console.error(error);
    res.status(400).send("Error saving user: " + error.message);
  }
});


app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});