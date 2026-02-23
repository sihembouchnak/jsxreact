import './Filter.css'

const Filter = ({ titleFilter, ratingFilter, onTitleChange, onRatingChange }) => {
  return (
    <div className="filter-container">
      <div className="filter-group">
        <label htmlFor="title-filter">Search by Title:</label>
        <input
          id="title-filter"
          type="text"
          placeholder="Enter movie title..."
          value={titleFilter}
          onChange={(e) => onTitleChange(e.target.value)}
          className="filter-input"
        />
      </div>
      <div className="filter-group">
        <label htmlFor="rating-filter">Minimum Rating:</label>
        <div className="rating-input-group">
          <input
            id="rating-filter"
            type="range"
            min="0"
            max="10"
            step="0.1"
            value={ratingFilter}
            onChange={(e) => onRatingChange(parseFloat(e.target.value))}
            className="filter-range"
          />
          <span className="rating-value">{ratingFilter.toFixed(1)}</span>
        </div>
      </div>
    </div>
  )
}

export default Filter
