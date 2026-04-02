import React from 'react';
import './sidebar.css';
import {
  Timeline,
  TrendingUp,
  PersonOutline,
  List,
  Home,
  FileUpload,
  MovieCreation,
} from '@mui/icons-material';
import { Link } from 'react-router-dom';

const Sidebar = () => {
  return (
    <div className="sidebarCom">
      <div className="sidebarWrapper">
        <div className="sidebarMenu">
          <h3 className="sidebarTitle">Dashboard</h3>
          <ul className="sidebarList">
            <li className="sidebarListItem">
              <Link to="/dashboard" className="link">
                <Home className="sidebarIcon" />
                Home
              </Link>
            </li>
            <li className="sidebarListItem">
              <Timeline className="sidebarIcon" />
              Profit
            </li>
            <li className="sidebarListItem">
              <TrendingUp className="sidebarIcon" />
              Subscription
            </li>
          </ul>
        </div>
        {/* Quick Menu */}
        <div className="sidebarMenu">
          <h3 className="sidebarTitle">Quick Menu</h3>
          <ul className="sidebarList">
            <li className="sidebarListItem">
              <Link to="/users" className="link">
                <PersonOutline className="sidebarIcon" />
                Users
              </Link>
            </li>
            <li className="sidebarListItem">
              <Link to="/movies" className="link">
                <MovieCreation className="sidebarIcon" />
                Movies
              </Link>
            </li>
            <li className="sidebarListItem">
            <Link to="/lists" className="link">
              <List className="sidebarIcon" />
              Lists
            </Link>
            </li>
            <li className="sidebarListItem">
             <Link to="/newMovie" className="link">
               <FileUpload className="sidebarIcon" />
               Add Movie
             </Link>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
