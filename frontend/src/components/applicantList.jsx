import React, {useState, useEffect} from 'react';
import axios from '../api';
import './applicantList.css';

const ApplicantList = () => {
  const [applicants, setApplicants] = useState([]);

  useEffect(() => {
    const fetchApplicants = async () => {
      try{
        const response = await axios.get('/api/applicants');
        setApplicants(response.data);
      }catch(error){
        console.error('Error fetching applicants',error);
      }
    };
    fetchApplicants();
  },[]);

  return (
    <div>
      <h2>Registered Applicants</h2>
      <ul>
        {applicants.map(applicant => (
          <li key={applicant.id}>
            <strong>Name:</strong> {applicant.name} <br />
            <strong>Email:</strong> {applicant.email} <br />
            <strong>Phone:</strong> {applicant.phone} <br />
            <strong>Skills:</strong> {applicant.skills} <br />
            <strong>Motivation:</strong> {applicant.motivation} <br />
            <strong>Registered At:</strong> {new Date(applicant.registered_at).toLocaleString()}
            <hr />
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ApplicantList;