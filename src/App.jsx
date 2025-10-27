import React from 'react';
import usePlaylist from './hooks/usePlaylist';
import Player from './components/Player';
import AddSongForm from './components/AddSongForm';
import Playlist from './components/Playlist';
import ErrorMessage from './components/ErrorMessage';
import Header from './components/Header'; // Import the new Header component

function App() {
  const {
    playlist,
    currentVideo,
    error,
    loading,
    addSong,
    deleteSong,
    updateDuration,
    playVideo,
    onPlayerStateChange,
    onPlayerEnd,
  } = usePlaylist();

  if (loading) {
    return <div className="min-h-screen bg-gray-900 text-white flex items-center justify-center">Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-black text-white flex flex-col items-center p-4 sm:p-6 md:p-8 font-sans">
      <div className="w-full max-w-4xl bg-gray-800 rounded-lg shadow-xl p-4 sm:p-6 md:p-8 border border-gray-700">
        {/* Page Title */}
        <Header title="Vibe Talkin" /> {/* Use the Header component */}
        
        <AddSongForm onAddSong={addSong} />

        <ErrorMessage message={error} />

        <Player
          videoId={currentVideo}
          onStateChange={onPlayerStateChange}
          onEnd={onPlayerEnd}
        />

        <Playlist
          playlist={playlist}
          currentVideo={currentVideo}
          onPlay={playVideo}
          onDelete={deleteSong}
          onUpdateDuration={updateDuration}
        />
      </div>
    </div>
  );
}

export default App;