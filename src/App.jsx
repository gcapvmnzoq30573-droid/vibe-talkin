import React from 'react';
import usePlaylist from './hooks/usePlaylist';
import Player from './components/Player';
import AddSongForm from './components/AddSongForm';
import Playlist from './components/Playlist';
import ErrorMessage from './components/ErrorMessage';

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
    <div className="min-h-screen bg-gray-900 text-white flex flex-col items-center p-4 sm:p-6 md:p-8">
      <div className="w-full max-w-4xl">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6 sm:mb-8 text-center text-blue-400">Vibe Talkin</h1>
        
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
