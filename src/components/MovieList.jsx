import React, { useEffect, useState } from 'react'
import MovieItem from './MovieItem'

const MovieList = () => {
  const [data, setData] = useState([]) 
  const [searchValue, setSearchValue] = useState("shrek")

  // Bir marta boshlang'ich ma'lumot olish
  useEffect(() => {
    fetchMovies(searchValue)
  }, [])

  // Fetch funksiyasi (qayta ishlatish uchun)
  const fetchMovies = (query) => {
    fetch(`https://www.omdbapi.com/?s=${query}&apikey=3bf3e15`)
      .then((res) => res.json())
      .then((res) => {
        if (res.Search) {
          setData(res.Search)
        } else {
          setData([]) // hech narsa topilmasa bo'sh array
        }
      })
      .catch(err => console.error(err))
  }

  const handleValue = (e) => {
    setSearchValue(e.target.value)
  }

  const handleSearch = () => {
    fetchMovies(searchValue)
  }

  return (
    <div id='wrap'>
      <div id='Search'>
        <input
          type="text"
          value={searchValue}
          onChange={handleValue}
          placeholder="Search movies..."
        />
        <button className='btn' onClick={handleSearch}>Search</button>
      </div>
      <div id='row'>
        {data.length > 0 ? (
          data.map(item => (
            <MovieItem {...item} key={item.imdbID} />
          ))
        ) : (
          <p>No movies found</p>
        )}
      </div>
    </div>
  )
}

export default MovieList
