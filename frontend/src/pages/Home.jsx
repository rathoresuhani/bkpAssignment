import React from 'react';
import {Link} from 'react-router-dom';

const Home = () => {
  return (
    <div>
      <h1>Welcome to Internship Portal</h1>
      <Link to='/register'>Register as Intern</Link>
      < br/>
      <Link to="applicants">View Applicants</Link>
    </div>
  )
};
export default Home;