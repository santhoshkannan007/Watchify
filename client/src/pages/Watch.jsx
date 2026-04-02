import React, { useEffect, useState } from 'react';
import styled from 'styled-components';
import { BsArrowLeft } from 'react-icons/bs';
import { useNavigate, useParams } from 'react-router-dom';

const Watch = () => {
  const navigate = useNavigate();
  const { videoId } = useParams();
  const [videoUrl, setVideoUrl] = useState('');

  useEffect(() => {
    const fetchVideoUrl = async () => {
      try {
        const response = await fetch(`http://localhost:8888/movies/${videoId}`);
        if (response.ok) {
          const videoUrl = await response.json();
          setVideoUrl(videoUrl);
        } else {
          console.error('Failed to fetch video URL:', response.statusText);
        }
      } catch (error) {
        console.error('Error fetching video URL:', error.message);
      }
    };

    fetchVideoUrl();
  }, [videoId]);

  return (
    <PlayContainer>
      <div className='player'>
        <div className='backArrow'>
          <BsArrowLeft onClick={() => navigate(-1)} />
        </div>
        <video src={videoUrl} autoPlay loop controls />
      </div>
    </PlayContainer>
  );
};

const PlayContainer = styled.div`
  .player {
    width: 100vw;
    height: 100vh;
    position: relative;

    .backArrow {
      position: absolute;
      padding: 1rem;
      z-index: 1;
      svg {
        font-size: 3rem;
        cursor: pointer;
        color: white;
      }
    }

    video {
      height: 100%;
      width: 100%;
    }
  }
`;

export default Watch;
