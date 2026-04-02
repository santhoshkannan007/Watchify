import React from 'react'
import "./topbar.css"
import NotificationImportantIcon from '@mui/icons-material/NotificationImportant';
import SettingsIcon from '@mui/icons-material/Settings';
import PowerSettingsNewIcon from '@mui/icons-material/PowerSettingsNew';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import SearchIcon from '@mui/icons-material/Search';
import AddIcon from '@mui/icons-material/Add';

import { useNavigate } from 'react-router-dom';

const Topbar = () => {

    const navigate = useNavigate()

    const handleLogout = async () => {
            navigate('/login'); // Redirect to login page after successful logout
            alert('Logout successfully!');
    }
    const handleAdd = () => {
        navigate("/newMovie")
    };

  return (
    <div className='topbar'>
        <div className="topbarWrapper">
            <div className="topLeft">
                <span className='logo'>Admin</span>
            </div>
            <div className="topRight">
                <div className="topbarIconContainer">
                    <NotificationImportantIcon/>
                </div>
                <div className="topbarIconContainer">
                    <AddIcon onClick={handleAdd} />
                </div>
                <div className="topbarIconContainer">
                    <SearchIcon />
                </div>
                <div className="topbarIconContainer">
                    <AccountCircleIcon />
                </div>
                <div className="topbarIconContainer">
                    <SettingsIcon/>
                </div>
                <div className="topbarIconContainer">
                    <PowerSettingsNewIcon onClick={handleLogout}/>
                </div>
            </div>
        </div>
    </div>
  )
}

export default Topbar