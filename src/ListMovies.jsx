import { Checkbox } from "@mui/material";
import FavoriteBorder from "@mui/icons-material/FavoriteBorder";
import Favorite from "@mui/icons-material/Favorite";
import ThumbDownIcon from '@mui/icons-material/ThumbDown';
import ThumbDownOffAltIcon from '@mui/icons-material/ThumbDownOffAlt';

function ListMovies({ movies, search, setLikedMovies, disLikedMovies, likedMovies }) {
  if (!movies || movies.length === 0) {
    return <p style={{ textAlign: 'center' }}>No movies found.</p>;
  }
  const filteredMovies = movies.filter(movie => movie.original_title.toLowerCase().includes(search.toLowerCase()));
  const label = { slotProps: { input: { 'aria-label': 'Checkbox demo' } } };


  const checkLiked = (toCheckMovie, likedMovies) => { 
            for(const currentMovie of likedMovies){
              if(currentMovie.id === toCheckMovie.id)
                return true
            }

          return false;
      }

  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px', justifyContent: 'center', height: '400px', width: '100%', overflow:'scroll' }}>
      {filteredMovies.map(movie => (
        <div key={movie.id} style={{ width: '200px', textAlign: 'center' }}>
          <img
            src={movie.poster_path}
            alt={movie.original_title}
            style={{ width: '100%', height: '300px', objectFit: 'cover' }}
          />
          <h3>{movie.original_title}</h3>
          <Checkbox checked={checkLiked(movie, likedMovies)} {...label} icon={<FavoriteBorder />} checkedIcon={<Favorite />} onClick={() => setLikedMovies(movie)} /> 
          <Checkbox {...label} icon={<ThumbDownOffAltIcon />} checkedIcon={<ThumbDownIcon />} onClick={() => disLikedMovies(movie)}/>
        </div>
      ))}
    </div>
  );
}

export default ListMovies;