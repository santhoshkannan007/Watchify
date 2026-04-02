import React, { useEffect, useState } from 'react';
import { AiOutlinePlus } from 'react-icons/ai';
import { BiChevronDown } from 'react-icons/bi';
import { BsCheck } from 'react-icons/bs';
import { IoPlayCircleSharp } from 'react-icons/io5';
import { RiThumbDownFill, RiThumbUpFill } from 'react-icons/ri';
import { useNavigate } from 'react-router-dom';
import styled from 'styled-components';

const MovieCard = ({ movie }) => {
  const [isHovered, setIsHovered] = useState(false);
  const navigate = useNavigate();

  return (
    <CardContainer
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <img src={movie.img} alt={movie.imgName} onClick={() => navigate(`/watch/${movie._id}`)} />
      {isHovered && (
        <div className="hover">
          <div className="image-video-container">
            <img
              src={movie.img}
              alt={movie.imgName}
              onClick={() => navigate(`/watch/${movie._id}`)}
            />
            <video
              src={movie.trailer}
              autoPlay={true}
              loop
              onClick={() => navigate(`/watch/${movie._id}`)}
            />
          </div>
          <div className="info-container flex column">
            <h3 className='name'>
              {movie.title}
            </h3>
            <div className="icons flex j-between">
              <div className="controls flex">
                <IoPlayCircleSharp title='Play' onClick={() => navigate(`/watch/${movie._id}`)} />
                <RiThumbUpFill title='Like' />
                <RiThumbDownFill title='Unlike' />
                <BsCheck title='Remove' />
                <AiOutlinePlus title='Add to List' />
              </div>
              <div className="info">
                <BiChevronDown title='More Info' />
              </div>
            </div>
            <div className="genres flex">
              <ul className='flex'>{movie.genre}</ul>
            </div>
          </div>
        </div>
      )}
    </CardContainer>
  );
};

const MovieList = () => {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        const response = await fetch('http://localhost:8888/movies');
        if (response.ok) {
          const movieData = await response.json();
          setMovies(movieData);
        } else {
          console.error('Failed to fetch movies:', response.statusText);
        }
      } catch (error) {
        console.error('Error fetching movies:', error.message);
      }
    };

    fetchMovies();
  }, []);

  return (
    <Container>
      {movies.map((movie) => (
        <MovieCard key={movie._id} movie={movie} />
      ))}
    </Container>
  );
};

const Container = styled.div`
  display: flex;
  flex-wrap: wrap; /* Allow movies to wrap to the next line */
  justify-content: space-around; /* Adjust as needed */
  gap: 16px; /* Adjust the gap between movie cards */
`;

const CardContainer = styled.div`
  max-width: 230px;
  width: 100%;
  cursor: pointer;
  position: relative;
  img {
    border-radius: 0.2rem;
    width: 100%;
    height: 100%;
    z-index: 10;
  }
  .hover{
    z-index: 90;
    height: max-content;
    width: 20rem;
    position: absolute;
    top: -18vh;
    left: 0;
    border-radius: 0.3rem;
    box-shadow: rgba(0, 0, 0, o.75) 0px 3px 10px;
    background-color: #181818;
    .image-video-container{
        position: relative;
        height: 140px;
        img{
            width: 100%;
            height: 140px;
            object-fit: cover;
            border-radius: 0.3rem;
            top: 0;
            z-index: 4;
            position: absolute;
        }
        video{
            width: 100%;
            height: 140px;
            object-fit: cover;
            border-radius: 0.3rem;
            top: 0;
            z-index: 5;
            position: absolute;
        }
    }
    .info-container {
        padding: 1rem;
        gap: 0.5rem;
      }
      .icons {
        .controls {
          display: flex;
          gap: 1rem;
        }
        svg {
          font-size: 2rem;
          cursor: pointer;
          transition: 0.3s ease-in-out;
          &:hover {
            color: #b8b8b8;
          }
        }
      }
  }
`;

export default MovieList;
