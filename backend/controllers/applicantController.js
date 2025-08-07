const db = require('../config/db');

const registerApplicant = (req,res) =>{
  const {name,email,phone,skills,motivation} = req.body;

  const sql = 'INSERT INTO interns (name, email, phone, skills, motivation) VALUES (?, ?, ?, ?, ?)';
  const values = [name,email,phone,skills,motivation];

  db.query(sql,values,(err,results) =>{
    if(err){
      console.error('Error inserting applicant:',err);
      return res.status(500).json({error: 'Server error'});
    }
    res.status(201).json({message: 'Applicant registered successfully'});
  });
};

const getApplicants = (req,res) =>{
  const sql = 'SELECT * FROM interns';
  db.query(sql,(err,results) =>{
    if(err){
      console.error('Error fetching interns',err);
      return res.status(500).json({error:'Server error'});
    }
    res.status(200).json(results);
  });
};

module.exports = {registerApplicant,getApplicants};