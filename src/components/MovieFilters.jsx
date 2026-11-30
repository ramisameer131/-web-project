export default function MovieFilters({ search, onSearchChange, sortBy, onSortChange, genre, onGenreChange, genres }) {
  return (
    <section className="filters" aria-label="Movie filters">
      <label className="search-field">
        <span className="sr-only">Search movies</span>
        <span aria-hidden="true">⌕</span>
        <input
          type="search"
          placeholder="Search by movie title..."
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
        />
      </label>
      <label className="select-field">
        <span className="sr-only">Filter by genre</span>
        <select value={genre} onChange={(event) => onGenreChange(event.target.value)}>
          <option value="All">All genres</option>
          {genres.map((item) => <option key={item} value={item}>{item}</option>)}
        </select>
      </label>
      <label className="select-field">
        <span className="sr-only">Sort movies</span>
        <select value={sortBy} onChange={(event) => onSortChange(event.target.value)}>
          <option value="rating-desc">Highest rating</option>
          <option value="rating-asc">Lowest rating</option>
          <option value="title-asc">Title: A to Z</option>
          <option value="year-desc">Newest first</option>
        </select>
      </label>
    </section>
  )
}