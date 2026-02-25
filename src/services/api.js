export const popularMovies = async () => {
    const response = await fetch(`https://jsonfakery.com/movies/paginated`);
    
    const data = await response.json();
    
    console.log("API Response", data.data);
    
    return data.data;
}

export const searchMovies = async (query) => {
    const response = await fetch(``);
    const data = await response.json();
    return data.results;
}