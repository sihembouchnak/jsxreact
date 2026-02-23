import { useState } from 'react'
import './AddMovieForm.css'

const AddMovieForm = ({ onAddMovie }) => {
  const [isOpen, setIsOpen] = useState(false)
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    posterURL: '',
    rating: 5,
  })

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData({
      ...formData,
      [name]: name === 'rating' ? parseFloat(value) : value,
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (formData.title.trim() && formData.description.trim() && formData.posterURL.trim()) {
      onAddMovie(formData)
      setFormData({
        title: '',
        description: '',
        posterURL: '',
        rating: 5,
      })
      setIsOpen(false)
    } else {
      alert('Please fill in all fields')
    }
  }

  return (
    <div className="add-movie-section">
      {!isOpen && (
        <button className="add-movie-btn" onClick={() => setIsOpen(true)}>
          + Add New Movie
        </button>
      )}

      {isOpen && (
        <div className="form-container">
          <div className="form-header">
            <h2>Add a New Movie</h2>
            <button className="close-btn" onClick={() => setIsOpen(false)}>
              ×
            </button>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="title">Movie Title *</label>
              <input
                id="title"
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                placeholder="Enter movie title"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="description">Description *</label>
              <textarea
                id="description"
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Enter movie description"
                rows="4"
                required
              ></textarea>
            </div>

            <div className="form-group">
              <label htmlFor="posterURL">Poster URL *</label>
              <input
                id="posterURL"
                type="url"
                name="posterURL"
                value={formData.posterURL}
                onChange={handleChange}
                placeholder="https://example.com/poster.jpg"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="rating">Rating (0-10)</label>
              <div className="rating-input">
                <input
                  id="rating"
                  type="range"
                  name="rating"
                  min="0"
                  max="10"
                  step="0.1"
                  value={formData.rating}
                  onChange={handleChange}
                />
                <span className="rating-display">{formData.rating.toFixed(1)}</span>
              </div>
            </div>

            <div className="form-actions">
              <button type="submit" className="submit-btn">
                Add Movie
              </button>
              <button
                type="button"
                className="cancel-btn"
                onClick={() => setIsOpen(false)}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  )
}

export default AddMovieForm
