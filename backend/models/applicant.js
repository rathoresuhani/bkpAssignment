const db = require('../config/db');

const createIntern = (internData,callback) =>{
  const sql = 'INSERT INTO interns (name,email,phone,skills,motivation) VALUES (?,?,?,?,?)';
  db.query(sql,[
    internData.name,
    internData.email,
    internData.phone,
    internData.skills,
    internData.motivation
  ],callback);
};
const getAllInterns = (callback) =>{
  const sql = 'SELECT * FROM interns';
  db.query(sql,callback);
};

module.exports = {createIntern, getAllInterns};