import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addMovie, getMoviesStatus, getMoviesError } from '../slices/movieSlice';

const AddMovieComponent = () => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: '',
    rating: '',
  });

  const dispatch = useDispatch();
  const status = useSelector(getMoviesStatus);
  const error = useSelector(getMoviesError);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleAddMovie = (e) => {
    e.preventDefault();
    dispatch(addMovie(formData));
    setFormData({ title: '', description: '', category: '', rating: '' });
  };

  return (
    <div>
      <h2>Add Movie</h2>
      <form onSubmit={handleAddMovie}>
        <input
          type="text"
          name="title"
          placeholder="Movie Title"
          value={formData.title}
          onChange={handleInputChange}
          required
        />
        <textarea
          name="description"
          placeholder="Movie Description"
          value={formData.description}
          onChange={handleInputChange}
          required
        />
        <input
          type="text"
          name="category"
          placeholder="Category"
          value={formData.category}
          onChange={handleInputChange}
          required
        />
        <input
          type="number"
          name="rating"
          placeholder="Rating"
          value={formData.rating}
          onChange={handleInputChange}
          required
        />
        <button type="submit">Add Movie</button>
      </form>
      <p>Status: {status}</p>
      {error && <p>Error: {error}</p>}
    </div>
  );
};

export default AddMovieComponent;
