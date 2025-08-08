const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(cors());
const mongoURI = 'mongodb+srv://ochiengderrick482:Spartan%408079@cluster0.57omgyx.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0';
app.use(express.json());

// Replace with yo; // For local
// const mongoURI = 'mongodb+srv://<user>:<password>@cluster0.mongodb.net/examresults?retryWrites=true&w=majority'; // For Atlas

mongoose.connect(mongoURI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log('MongoDB connected!'))
  .catch(err => console.error('MongoDB connection error:', err));

  
app.listen(5000, () => console.log('Server running on port 5000'));
