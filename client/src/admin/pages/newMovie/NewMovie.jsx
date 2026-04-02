import { IoArrowBack } from 'react-icons/io5';
import './newMovie.css';

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const NewMovie = () => {
  const [formData, setFormData] = useState({
    title: '',
    img: '',
    imgName: '',
    trailer: '',
    video: '',
    genre: '',
  });

  const [successMessage, setSuccessMessage] = useState('');

  const navigate = useNavigate()

  const handleBackButtonClick = () => {
    navigate("/dashboard")
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('http://localhost:8888/movies', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setSuccessMessage('Movie added successfully');
        // Handle success, e.g., redirect to movie list page
        alert('Movie added successfully');
        navigate("/dashboard")
      } else {
        console.error('Failed to add movie:', response.statusText);
        // Handle error, e.g., show error message to the user
      }
    } catch (error) {
      console.error('Error:', error.message);
    }
  };


  return (
    <form onSubmit={handleSubmit} className="movie-form">
  <div className="back-arrow">
    <IoArrowBack size={40} onClick={() => handleBackButtonClick()} />
  </div>
  <div className="text">Add Movie/Tv Show Here!</div>

  <div className="form-row">
    <label>
      Title:
      <input type="text" name="title" value={formData.title} onChange={handleChange} placeholder="Enter title" required />
    </label>

    <label>
      Image URL:
      <input type="text" name="img" value={formData.img} onChange={handleChange} placeholder="Enter image URL" required />
    </label>

    <label>
      Image Name:
      <input type="text" name="imgName" value={formData.imgName} onChange={handleChange} placeholder="Enter image name" required />
    </label>
  </div>

  <div className="form-row">
    <label>
      Trailer URL:
      <input type="text" name="trailer" value={formData.trailer} onChange={handleChange} placeholder="Enter trailer URL"required />
    </label>

    <label>
      Video URL:
      <input type="text" name="video" value={formData.video} onChange={handleChange} placeholder="Enter video URL" required />
    </label>

    <label>
      Genre:
      <input type="text" name="genre" value={formData.genre} onChange={handleChange} placeholder="Enter genre" required />
    </label>
  </div>

  <button type="submit">Add Movie</button>

  {successMessage && <p className="success-message">{successMessage}</p>}
    </form>

  );
};

export default NewMovie;
