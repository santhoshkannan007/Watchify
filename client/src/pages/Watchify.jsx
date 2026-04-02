import React, { useEffect, useState } from 'react'
import styled from 'styled-components'
import { AiOutlineInfoCircle } from 'react-icons/ai'
import { FaPlay } from "react-icons/fa";
import { useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'; 

import TopNav from '../components/TopNav'
import backgroundImage from "../assets/home.jpg";
import MovieLogo from "../assets/homeTitle.webp";
//import Card from '../components/Card';
import { fetchMovies, getGenres } from '../store';
import SliderContainer from '../components/SliderContainer';

const Watchify = () => {

  const [isScrolled, setIsScrolled] = useState(false)

  const navigate = useNavigate()

  const movies = useSelector((state)=> state.watchify.movies)

  const generesLoaded = useSelector((state)=>state.watchify.generesLoaded)

  const dispatch = useDispatch();

  useEffect(()=>{
    dispatch(getGenres())
  }, [dispatch]);

  useEffect(() => {
    if (generesLoaded) {
      dispatch(fetchMovies({ type: "all" }));
    }
  }, [generesLoaded, dispatch]);  


  window.onscroll =() =>{
    setIsScrolled(window.pageYOffset === 0 ? false: true)
    return ()=>(window.onscroll = null)
  };

  //console.log(movies)

  return (
    <HeroContainer>
      <div className='hero'>
        <TopNav isScrolled={isScrolled}/>
        <img
          src={backgroundImage}
          alt="background"
          className="background-image"
        />
        <div className="container">
          <div className="logo">
              <img src={MovieLogo} alt="Movie Logo" />
            </div>
          <div className="btn">
            <button onClick={()=> navigate("/player")} className='playBtn'>
              <FaPlay />
              Play
            </button>
            <button className='moreBtn'>
              <AiOutlineInfoCircle />
              More
            </button>
          </div>
        </div>
      </div>
      {/* <Card/> */}
      <SliderContainer movies={movies} />
    </HeroContainer>
  )
}

const HeroContainer = styled.div`
.hero {
  position: relative;
  .background-image {
    filter: brightness(60%);
  }
  img {
    height: 100vh;
    width: 100vw;
  }
  .container {
    position: absolute;
    bottom: 1rem;
    .logo {
      img {
        width: 70%;
        height: 100%;
        margin-left: 5rem;
      }
    }
    .btn {
      display: flex;
      margin: 5rem;
      gap: 1rem;
    }

    .playBtn {
      display: flex;
      align-items: center;
      justify-content: center;
      background-color: black;
      color: red;
      border-radius: 1rem;
      font-size: 1rem;
      gap: 1rem;
      padding: 0.5rem;
      padding-left: 2rem;
      padding-right: 2.4rem;
      border: none;
      border: 0.1rem solid white;
      cursor: pointer;
    }
    .moreBtn {
      display: flex;
      align-items: center;
      justify-content: center;
      color: white;
      background-color: black;
      border-radius: 1rem;
      font-size: 1rem;
      gap: 1rem;
      padding: 0.7rem;
      padding-left: 2rem;
      padding-right: 2.4rem;
      border: 0.1rem solid white;
      cursor: pointer;
    }
  }
}
`

export default Watchify