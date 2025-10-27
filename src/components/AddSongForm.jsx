import React, { useState } from 'react';

const AddSongForm = ({ onAddSong }) => {
  const [url, setUrl] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (url) {
      onAddSong(url);
      setUrl('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex mb-6 shadow-lg">
      <input
        type="text"
        className="flex-grow p-3 bg-gray-800 border border-gray-700 rounded-l-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        placeholder="Enter YouTube URL"
        value={url}
        onChange={(e) => setUrl(e.target.value)}
      />
      <button
        type="submit"
        className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-r-lg transition-colors duration-300"
      >
        Add
      </button>
    </form>
  );
};

export default AddSongForm;
