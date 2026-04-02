import React, { useState } from 'react'
import { FaPowerOff } from "react-icons/fa";
import styled from 'styled-components'
import { Link, useNavigate } from 'react-router-dom'
import { FaSearch } from "react-icons/fa";
import { RxAvatar } from "react-icons/rx";

const TopNav = ({ isScrolled }) => {
  const [showSearch, setShowSearch] = useState(false);
  const [inputHover, setInputHover] = useState(false);
  const [showEmail, setShowEmail] = useState(false);

  const email = localStorage.getItem('email');
  const navigate = useNavigate();

  const navlinks = [
    { name: 'Home', link: '/home' },
    { name: 'Tv Shows', link: '/tv' },
    { name: 'Movies', link: '/movie' },
    { name: 'New Updates', link: '/new' },
    { name: 'My List', link: '/list' },
  ];

  const handleLogout = async () => {
    window.alert('You Successfully Logout');
    navigate('/login'); // Redirect to login page after successful logout
  };

  return (
    <NavContainer>
      <nav className={`${isScrolled ? 'scrolled' : 'notScroll'}`}>
        <div className="leftSide">
          <div className="logo">
            <img src="logo.png" alt="Logo" />
          </div>
          <ul className="links">
            {navlinks.map(({ name, link }) => (
              <li key={name}>
                <Link to={link}>{name}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="right">
          <div
            className={`search ${showSearch ? 'show-search' : ''}`}
            onFocus={() => setShowSearch(true)}
            onBlur={() => {
              if (!inputHover) {
                setShowSearch(false);
              }
            }}
          >
            <button>
              <FaSearch />
            </button>
            <input
              type="text"
              placeholder="Search"
              onMouseEnter={() => setInputHover(true)}
              onMouseLeave={() => setInputHover(false)}
              onBlur={() => {
                setShowSearch(false);
                setInputHover(false);
              }}
            />
          </div>
        </div>
        <div className="rightSide">
          <button onClick={() => setShowEmail(!showEmail)}>
            <RxAvatar />
            {showEmail && email}
          </button>
          <button onClick={handleLogout}>
            <FaPowerOff />
          </button>
        </div>
      </nav>
    </NavContainer>
  );
};

const NavContainer = styled.div`
.notScroll{
    display: flex;
  }
  .scrolled{
    display: flex;
    background-color: black;
  }
  nav{
    position: sticky;
    top: 0;
    height: 4rem;
    width: 100%;
    justify-content: space-between;
    position: fixed;
    z-index: 2;
    padding: 0.4rem;
    align-items: center;
    transition: 0.3s ease-in-out;
    
   .leftSide{
    display: flex;
    align-items: center;
    gap: 2rem;
    margin-left: 2rem;

    .logo{
        display: flex;
        justify-content: center;
        align-items: center;
       }
       img{
        width: 10rem;
        height: 2rem;
       }
      }
      .links{
        display: flex;
        list-style-type: none;
        gap: 3rem;
        li{
            a{
                color: white;
                text-decoration: none;
            }
        }
      }
    }

    .rightSide{
        display: flex;
        align-items: center;
        gap: 1rem;
        margin-right: 1rem;
        button{
            background-color: transparent;
            border: none;
            cursor: pointer;
        }&:focus{
            outline: none;
        }svg{
            color: red;
            font-size: 1.5rem;
        }
    }
    .right {
        gap: 1rem;
        button {
          background-color: transparent;
          border: none;
          cursor: pointer;
          &:focus {
            outline: none;
          }
          svg {
            color: #f34242;
            font-size: 1.2rem;
          }
        }
        .search {
          display: flex;
          gap: 0.4rem;
          align-items: center;
          justify-content: center;
          padding: 0.2rem;
          padding-left: 0.5rem;
          button {
            background-color: transparent;
            border: none;
            &:focus {
              outline: none;
            }
            svg {
              color: white;
              font-size: 1.2rem;
            }
          }
          input {
            width: 0;
            opacity: 0;
            visibility: hidden;
            transition: 0.3s ease-in-out;
            background-color: transparent;
            border: none;
            color: white;
            &:focus {
              outline: none;
            }
          }
        }
        .show-search {
          border: 1px solid white;
          background-color: rgba(0, 0, 0, 0.6);
          input {
            width: 100%;
            opacity: 1;
            visibility: visible;
            padding: 0.3rem;
          }
        }
      }
    }
`

export default TopNav