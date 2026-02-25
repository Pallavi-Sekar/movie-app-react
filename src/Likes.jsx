import { Checkbox } from "@mui/material";
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import DeleteIcon from '@mui/icons-material/Delete';

function Likes({ movies = [], setLikedMovies }) {
    const label = { slotProps: { input: { 'aria-label': 'Checkbox demo' } } };

    const removeMovie = (id) => {
        console.log(id)
        movies = movies.filter((movie) => movie.id !== id)
        console.log("after removing", movies);
       setLikedMovies(movies)
    }
  return (
    <div>
      <h2>Liked Movies</h2>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px', justifyContent: 'center' }}>
      {movies.map(movie => ( 
        <div key={movie.id} style={{ width: '200px', textAlign: 'center' }}>
          <img
            src={movie.poster_path}
            alt={movie.original_title}
          />
          <h3>{movie.title}</h3>
          <Checkbox {...label} icon={<DeleteOutlineIcon />} checkedIcon={<DeleteIcon />} onClick={() => {removeMovie(movie.id)}}/>
        </div>
      ))}
    </div>
    </div>
  );
}

export default Likes;