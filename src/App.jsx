import { useState, useEffect } from 'react';
import Search from './Search.jsx';
import ListMovies from './ListMovies.jsx';
import Likes from './Likes.jsx';
import Dislikes from './Dislikes.jsx';
import { searchMovies, popularMovies } from './services/api.js';

function App() {
  const [search, setSearch] = useState('');
  const [likedMovies, setLikedMovies] = useState([]);
  const [disLikedMovies, setDisLikedMovies] = useState([]);
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    const loadMovies = async () => {
      const data = await popularMovies();
      setMovies(data);
    };

    loadMovies();
  }, []);
  return (
    <div style={{ height:'100%'}}>
      <Search onSearch={setSearch} />
      <ListMovies

        movies={movies}

        search={search}

        setLikedMovies={(movie) => {
          const tempLikeMovies = [...likedMovies, movie]
          setLikedMovies(tempLikeMovies);
        }}

        disLikedMovies={(movie) => {
          const tempDislikedMovies = [...disLikedMovies, movie]
          setDisLikedMovies(tempDislikedMovies)
        }}

        likedMovies = {likedMovies}
        />
      <Likes movies={likedMovies} setLikedMovies={setLikedMovies} /> <Dislikes movies={disLikedMovies} />
    </div>
  );
}

export default App;