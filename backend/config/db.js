const mysql = require('mysql2');
const dotenv = require('dotenv');
dotenv.config();

const connection = mysql.createConnection({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '@Suhani123',
  database: process.env.DB_NAME || 'internship_portal'
});

connection.connect((err) =>{
  if(err){
    console.error('MYSQL connection failed:',err.stack);
    return;
  }
  console.log('MYSQL connected as id ' + connection.threadId);
});

module.exports = connection;