import { Checkbox } from "@mui/material";
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import DeleteIcon from '@mui/icons-material/Delete';


function Dislikes({ movies = [], setDislikedMovies }) {
    console.log('Disliked Movies:', movies);
    const label = { slotProps: { input: { 'aria-label': 'Checkbox demo' } } };

    const removeMovie = (id) => {
        console.log(id)
        movies = movies.filter((movie) => movie.id !== id)
        console.log("after removing", movies);
       setDislikedMovies(movies)
    }
  return (
    <div>
      <h2>Disliked Movies</h2>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px', justifyContent: 'center' }}>
      {movies.map((movie) => (
        <div key={movie.id} style={{ width: '200px', textAlign: 'center' }}>
          <img
            src={movie.poster}
            alt={movie.title}
          />
          <h3>{movie.title}</h3>
          <Checkbox {...label} icon={<DeleteOutlineIcon />} checkedIcon={<DeleteIcon />} onClick={() => {removeMovie(movie.id)}}/>
        </div>
      ))}
    </div>
    </div>
  );
}

export default Dislikes;