import React from 'react';

const PlaylistItem = ({ video, isCurrent, onPlay, onDelete, onUpdateDuration }) => {
  return (
    <li className={`flex flex-col sm:flex-row items-center p-3 rounded-lg shadow-md gap-3 ${isCurrent ? 'bg-blue-900' : 'bg-gray-700'}`}>
      <span className="flex-grow font-semibold truncate text-center sm:text-left">{video.title} ({video.youtubeId})</span>
      
      <div className="flex items-center gap-3">
        <input
          type="number"
          value={video.duration}
          onChange={(e) => onUpdateDuration(video.id, e.target.value)}
          className="w-24 p-2 bg-gray-600 border border-gray-500 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          title="재생 시간(초)"
        />
        <button
          onClick={() => onPlay(video.youtubeId)}
          className="bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded-md transition-colors duration-300"
        >
          Play
        </button>
        <button
          onClick={() => onDelete(video.id)}
          className="bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-4 rounded-md transition-colors duration-300"
        >
          Delete
        </button>
      </div>
    </li>
  );
};

export default PlaylistItem;
