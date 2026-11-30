import { useMemo, useState } from 'react'
import { movies } from '../data/movies'
import MovieCard from '../components/MovieCard'
import MovieFilters from '../components/MovieFilters'

export default function Home() {
  const [search, setSearch] = useState('')
  const [sortBy, setSortBy] = useState('rating-desc')
  const [genre, setGenre] = useState('All')

  const genres = useMemo(() => [...new Set(movies.map((movie) => movie.genre))].sort(), [])

  const visibleMovies = useMemo(() => {
    const filtered = movies.filter((movie) => {
      const matchesSearch = movie.title.toLowerCase().includes(search.toLowerCase().trim())
      const matchesGenre = genre === 'All' || movie.genre === genre
      return matchesSearch && matchesGenre
    })

    return [...filtered].sort((a, b) => {
      switch (sortBy) {
        case 'rating-asc': return a.rating - b.rating
        case 'title-asc': return a.title.localeCompare(b.title)
        case 'year-desc': return b.year - a.year
        default: return b.rating - a.rating
      }
    })
  }, [search, genre, sortBy])

  return (
    <main>
      <section className="hero">
        <div className="container hero-content">
          <p className="eyebrow">YOUR MOVIE DISCOVERY SPACE</p>
          <h1>Find your next<br /><span>great story.</span></h1>
          <p className="hero-copy">Explore a hand-picked collection of movies, search by title, and sort by what matters to you.</p>
          <a className="primary-button hero-button" href="#movie-library">Explore movies <span>↓</span></a>
        </div>
        <div className="hero-glow" aria-hidden="true" />
      </section>

      <section className="container library-section" id="movie-library">
        <div className="section-heading">
          <div>
            <p className="eyebrow">THE COLLECTION</p>
            <h2>Movie library</h2>
          </div>
          <p className="result-count">{visibleMovies.length} of {movies.length} movies</p>
        </div>

        <MovieFilters
          search={search}
          onSearchChange={setSearch}
          sortBy={sortBy}
          onSortChange={setSortBy}
          genre={genre}
          onGenreChange={setGenre}
          genres={genres}
        />

        {visibleMovies.length > 0 ? (
          <div className="movie-grid">
            {visibleMovies.map((movie) => <MovieCard key={movie.id} movie={movie} />)}
          </div>
        ) : (
          <div className="empty-state">
            <span>⌕</span>
            <h3>No movies found</h3>
            <p>Try another title or choose a different genre.</p>
            <button className="secondary-button" onClick={() => { setSearch(''); setGenre('All') }}>Clear filters</button>
          </div>
        )}
      </section>
    </main>
  )
}