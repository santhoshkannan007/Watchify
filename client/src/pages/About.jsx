import React from 'react';
import './about.css'
import Header from '../components/Header';
import Footer from './footer/Footer';

const About = () => {
  return (
    <div className="headcomponent">
        <Header/>
        <div className="about-page">
          <div className="text">
          <h1>About Our Watchify App</h1>
          <p >
              Welcome to our Watchify app! We are dedicated to providing you with a
              seamless and enjoyable movie-watching experience.
          </p>
          <div className='img2'>
          <img src="https://i.ytimg.com/vi/lSxiHJKjm5A/maxresdefault.jpg" alt="" /></div>

          <h2>Our Mission</h2>
          <p>
              Our mission is to bring the best movies and TV shows to your fingertips. We
              strive to deliver a vast library of content that caters to all tastes and
              preferences.
          </p>
          <div className='img2'>
          <img src="https://cdn.kinocheck.com/i/x3wrs8v4u4.jpg" alt="" /></div>
          
          <h2>Features</h2>
          <ul>
            <li>Extensive Movie Library</li>
            <li>High-Quality Streaming</li>
            <li>Personalized Recommendations</li>
            <li>User-Friendly Interface</li>
            <li>Continuous Updates</li>
          </ul>
          <div className='img2'>
          <img src="https://img.mensxp.com/media/content/2020/Sep/1---Amblin-Entertainment_5f71ea1ab6c5e.jpeg" alt="" /></div>

          <h2>Contact Us</h2>
          <p>
            If you have any questions, suggestions, or feedback, feel free to contact us
            at <a href="mailto:info@example.com">info@watchify.com</a>.
          </p>

          <p>Thank you for choosing our Watchify app!</p>
          <Footer/>
          </div>
        </div> 

    </div>
  );
};

export default About;
