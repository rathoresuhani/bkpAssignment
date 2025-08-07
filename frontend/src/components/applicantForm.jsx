import React, {useState} from 'react';
import api from '../api';
import './applicantForm.css';


const ApplicantForm = () =>{
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    skills:"",
    motivation:""
  });

const handleChange = (e) => {
  setForm({...form, [e.target.name]:e.target.value});
};

const handleSubmit = async (e) => {
  e.preventDefault();
  try{
    await api.post("/api/applicants",form);
    alert("Application registered successfully!");
    setForm({name: "",email:"",phone:"",skills:"",motivation:""})
  }catch(error){
    console.error("Error submitting form:", error);
    alert("Registration failed");
  }
};

return (
  <form onSubmit={handleSubmit}>
    <h2>Register as Intern</h2>
    <input name="name" placeholder="Name" value={form.name} onChange={handleChange} required />
    <input name="email" type="email" placeholder="Email" value={form.email} onChange={handleChange} required />
    <input name="phone" type="tel" placeholder="Phone no." value={form.phone} onChange={handleChange} required />
    <input name="skills" placeholder="Skills (e.g.,HTML,Python)" value={form.skills} onChange={handleChange} required />
    <textarea name="motivation" placeholder="Why do you want to join us?" value={form.motivation} onChange={handleChange} required />
    <button type="submit">Register</button>
  </form>
);
};

export default ApplicantForm;