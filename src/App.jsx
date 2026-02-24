import { useState } from 'react';
import Search from './Search.jsx';
import ListMovies from './ListMovies.jsx';
import Likes from './Likes.jsx';
import Dislikes from './Dislikes.jsx';

function App() {
  const [search, setSearch] = useState('');
  const [likedMovies, setLikedMovies] = useState([]);
  const [disLikedMovies, setDisLikedMovies] = useState([]);

  const sampleMovies = [
    { id: 1, title: 'The Shawshank Redemption', poster: 'https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcTRQY22fAfc4eI-8Fpg12E7d7O68wz0uqJvXHunh8l3Xbg1T6Np' },
    { id: 2, title: 'The Godfather', poster: 'https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcRsh_qdacnVvke0oo237dKnhGVpAelf8TElc6fSuhQaBlFIITew' },
    { id: 3, title: 'The Dark Knight', poster: 'https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcR2Cghv6inVgiEL-vAYFJg8Rff175LiNaWKzV4tytSLG6D0c2n_' },
  ];

  return (
    <div>
      <Search onSearch={setSearch} />
      <ListMovies
      
      movies={sampleMovies}
      
      search = {search} 
      
      likedMovies={(movie) => {
        const tempLikeMovies = [...likedMovies, movie]
        setLikedMovies(tempLikeMovies);
      }} 
      
      disLikedMovies={(movie) => {
        const tempDislikedMovies = [...disLikedMovies, movie]
        setDisLikedMovies(tempDislikedMovies)
      }} />
      <Likes movies={likedMovies} setLikedMovies={setLikedMovies}/> <Dislikes movies={disLikedMovies}/>
    </div>
  );
}

export default App;