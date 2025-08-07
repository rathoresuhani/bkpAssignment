const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const db = require('./config/db'); 
const applicantRoutes = require('./routes/applicantRoutes');
dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

db.connect((err) =>{
  if(err){
    console.error('Database connection failed',err);
    process.exit(1);
  }
  console.log('Database connected successfully');
});
app.use('/api/applicants',applicantRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server is running on PORT http://localhost:${PORT}`);
});
