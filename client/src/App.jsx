import React from 'react'
import {BrowserRouter, Route, Routes} from 'react-router-dom'

import Login from './pages/Login'
import Signup from './pages/Signup'
import Watchify from './pages/Watchify'
import MoviePage from './pages/MoviePage'
import Player from './pages/Player'
import Dashboard from '../src/admin/Dashboard'
import About from './pages/About'
import TvShows from './pages/TvShows'
import MovieList from './admin/pages/MovieList/MovieList'
import UserList from './admin/pages/userList/UserList'
import NewMovie from './admin/pages/newMovie/NewMovie'
import NewUpdates from './pages/newUpdates/NewUpdates'
import Watch from './pages/Watch'

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route exact path="/login" element={<Login />} />
        <Route exact path="/signup" element={<Signup/>} />
        <Route exact path="/home" element={<Watchify />} />
        <Route path="/player" element={<Player />} />
        <Route path="/tv" element={<TvShows />} />
        <Route path="/movie" element={<MoviePage />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/" element={<About />} />
        <Route path="/movies" element={<MovieList />}/>
        <Route path="/users" element={<UserList />}/>
        <Route path="/newMovie" element={<NewMovie />}/>
        <Route path="/new" element={<NewUpdates />}/>
        <Route path="/watch/:videoId" element={<Watch />}/>
      </Routes>
    </BrowserRouter>
  )
}

export default App