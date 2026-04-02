import React from 'react';
import './new.css';
import TopNav from '../../components/TopNav';
import MovieList from '../movieList/MovieList';

const NewUpdates = () => {
  return (
    <div className="">
      <TopNav />
        <div className='container'>
          <div className="img-container">
            <img
              src="https://stop.publichealth.gwu.edu/sites/g/files/zaxdzs4356/files/2019-04/News.jpg"
              alt=""
            />
          </div>
          <h1>Recently Updated</h1>
          <div className='gap'>
            <MovieList />
          </div>
      </div>
    </div>
  );
};

export default NewUpdates;
