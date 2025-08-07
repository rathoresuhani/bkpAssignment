import React from 'react';
import {BrowserRouter as Router,Routes,Route} from 'react-router-dom';
import Home from './pages/Home';
import Register from './pages/Register';
import Applicants from './pages/Applicants';


const App = () =>{
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/register" element={<Register />} />
        <Route path="/applicants" element={<Applicants />} />
      </Routes>
    </Router>
  );
};

export default App;