import React from 'react';
import PlaylistItem from './PlaylistItem';

const Playlist = ({ playlist, currentVideo, onPlay, onDelete, onUpdateDuration }) => {
  return (
    <div className="bg-gray-800 p-4 sm:p-6 rounded-lg shadow-lg">
      <h2 className="text-2xl font-bold mb-4 text-blue-300">Playlist</h2>
      <ul className="space-y-3">
        {playlist.length === 0 ? (
          <p className="text-gray-400 text-center">Your playlist is empty. Add some videos!</p>
        ) : (
          playlist.map((video) => (
            <PlaylistItem
              key={video.id}
              video={video}
              isCurrent={currentVideo === video.youtubeId}
              onPlay={onPlay}
              onDelete={onDelete}
              onUpdateDuration={onUpdateDuration}
            />
          ))
        )}
      </ul>
    </div>
  );
};

export default Playlist;
