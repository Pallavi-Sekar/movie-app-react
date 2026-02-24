import { Checkbox } from "@mui/material";
import FavoriteBorder from "@mui/icons-material/FavoriteBorder";
import Favorite from "@mui/icons-material/Favorite";
import ThumbDownIcon from '@mui/icons-material/ThumbDown';
import ThumbDownOffAltIcon from '@mui/icons-material/ThumbDownOffAlt';

function ListMovies({ movies, search, likedMovies, disLikedMovies }) {
  if (!movies || movies.length === 0) {
    return <p style={{ textAlign: 'center' }}>No movies found.</p>;
  }
  const filteredMovies = movies.filter(movie => movie.title.toLowerCase().includes(search.toLowerCase()));
  const label = { slotProps: { input: { 'aria-label': 'Checkbox demo' } } };

  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px', justifyContent: 'center' }}>
      {filteredMovies.map(movie => (
        <div key={movie.id} style={{ width: '200px', textAlign: 'center' }}>
          <img
            src={movie.poster}
            alt={movie.title}
            style={{ width: '100%', height: '300px', objectFit: 'cover' }}
          />
          <h3>{movie.title}</h3>
          <Checkbox {...label} icon={<FavoriteBorder />} checkedIcon={<Favorite />} onClick={() => likedMovies(movie)}/> <Checkbox {...label} icon={<ThumbDownOffAltIcon />} checkedIcon={<ThumbDownIcon />} onClick={() => disLikedMovies(movie)}/>
        </div>
      ))}
    </div>
  );
}

export default ListMovies;