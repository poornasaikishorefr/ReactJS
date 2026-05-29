import React from 'react';
import { useFetchData } from '../hooks/useFetchData';
import { movieRequests } from '../constants/requests';

const GetMoviesComponent = () => {
  const { data, loading, error } = useFetchData(movieRequests.fetchAllMovies);

  if (loading) return <p>Loading movies...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div>
      <h2>All Movies</h2>
      <pre>{JSON.stringify(data, null, 2)}</pre>
    </div>
  );
};

export default GetMoviesComponent;
