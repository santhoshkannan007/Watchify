import React, { useEffect, useState } from "react";
import styled from "styled-components";
import { useSelector, useDispatch } from "react-redux";
import { fetchMovies, getGenres } from "../store";
import SelectGenre from "../components/SelectGenre";
import NotAvailable from "../components/NotAvailable";
import SliderContainer from "../components/SliderContainer";
import TopNav from "../components/TopNav";

const TvShows = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const movies = useSelector((state) => state.watchify.movies);
  const genres = useSelector((state) => state.watchify.genres);
  const generesLoaded = useSelector((state) => state.watchify.generesLoaded);

  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(getGenres());
  }, [dispatch]);

  useEffect(() => {
    if (generesLoaded) {
      dispatch(fetchMovies({ genres, type: "tv" }));
    }
  }, [generesLoaded, dispatch, genres]); // Include dispatch and genres in the dependency array

  window.onscroll = () => {
    setIsScrolled(window.pageYOffset === 0 ? false : true);
    return () => (window.onscroll = null);
  };

  return (
    <Container>
      <div className="navbar">
        <TopNav isScrolled={isScrolled} />
      </div>
      <div className="data">
        <SelectGenre genres={genres} type="tv" />
        {movies.length ? <SliderContainer movies={movies} /> : <NotAvailable />}
      </div>
    </Container>
  );
}

const Container = styled.div`
  .data {
    margin-top: 8rem;
    background-color: black;
    .not-available {
      text-align: center;
      background-color: black;
      color: white;
      margin-top: 4rem;
    }
  }
`;

export default TvShows;
