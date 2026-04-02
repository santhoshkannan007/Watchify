import axios from 'axios';
import './dash.css'
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Topbar from './components/topbar/Topbar';
import Sidebar from './components/sidebar/Sidebar'

const Dashboard = () => {
  const [suc, setSuc] = useState();
  const navigate = useNavigate();

  axios.defaults.withCredentials = true;
  useEffect(() => {
    axios.get('http://localhost:8888/dashboard')
      .then(res => {
        if (res.data === "Success") {
          setSuc("Successed !");
        } else {
          navigate("/login");
        }
      })
      .catch(err => console.log(err));
  }, [navigate]); 

  return (
    <div>
       <Topbar/>
       <div className='container'>
        <div className='sideside'>
          <Sidebar />
        </div>
       </div>
      <p>{suc}</p>
    </div>
  );
};

export default Dashboard;
