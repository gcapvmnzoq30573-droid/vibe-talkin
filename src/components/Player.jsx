import React from 'react';
import YouTube from 'react-youtube';

const Player = ({ videoId, onReady, onStateChange, onEnd }) => {
  if (!videoId) {
    return (
      <div className="w-full max-w-4xl mb-6 shadow-2xl rounded-lg overflow-hidden bg-gray-800">
        <div className="aspect-w-16 aspect-h-9 flex items-center justify-center">
          <p className="text-gray-400">Select a video to play</p>
        </div>
      </div>
    );
  }

  const opts = {
    height: '390',
    width: '640',
    playerVars: {
      autoplay: 1,
    },
  };

  return (
    <div className="w-full max-w-4xl mb-6 shadow-2xl rounded-lg overflow-hidden">
      <div className="aspect-w-16 aspect-h-9">
        <YouTube
          videoId={videoId}
          opts={opts}
          className="w-full h-full"
          key={videoId}
          onReady={onReady}
          onStateChange={onStateChange}
          onEnd={onEnd}
        />
      </div>
    </div>
  );
};

export default Player;
