function Search({ onSearch }) {
    const handleChange = (e) => {
        console.log('Input changed:', e.target.value);
        onSearch(e.target.value);
    }
    return (
        <div>
            <input type="text" placeholder="Search movies..." style={{width: '100%', padding: '10px', boxSizing: 'border-box'}} onChange={handleChange}/>
        </div>
    )
    }

export default Search