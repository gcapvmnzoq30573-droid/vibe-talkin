import React, { useState, useEffect, useRef } from 'react';
import YouTube, { PlayerState } from 'react-youtube';

function App() {
  const [url, setUrl] = useState('');
  const [playlist, setPlaylist] = useState([]);
  const [currentVideo, setCurrentVideo] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const timeoutRef = useRef(null);

  useEffect(() => {
    try {
      const savedPlaylist = localStorage.getItem('playlist');
      if (savedPlaylist) {
        setPlaylist(JSON.parse(savedPlaylist));
      }
    } catch (e) {
      console.error("Failed to load playlist from local storage", e);
      setError("Could not load playlist.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem('playlist', JSON.stringify(playlist));
    } catch (e) {
      console.error("Failed to save playlist to local storage", e);
      setError("Could not save playlist.");
    }
  }, [playlist]);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const addSong = () => {
    setError('');
    const youtubeIdRegex = /(?:https?:\/\/)?(?:www\.)?(?:youtube\.com\/(?:[^\/\n\s]+\/\S+\/|(?:v|e(?:mbed)?)\/|\S*?[?&]v=)|youtu\.be\/)([a-zA-Z0-9_-]{11})/;
    const match = url.match(youtubeIdRegex);
    const youtubeId = match ? match[1] : null;

    if (youtubeId) {
      if (!playlist.find(video => video.youtubeId === youtubeId)) {
        const newVideo = {
          id: Date.now(),
          youtubeId,
          title: `Video ${playlist.length + 1}`, // Placeholder title
          duration: 30,
        };
        const newPlaylist = [...playlist, newVideo];
        setPlaylist(newPlaylist);
        if (!currentVideo) {
          setCurrentVideo(newVideo.youtubeId);
        }
      } else {
        setError("This video is already in the playlist.");
      }
    } else {
      setError("Invalid YouTube URL. Please enter a valid URL.");
    }
    setUrl('');
  };

  const deleteSong = (id) => {
    setPlaylist(playlist.filter(video => video.id !== id));
  };

  const updateDuration = (id, duration) => {
    const newPlaylist = playlist.map(video =>
      video.id === id ? { ...video, duration: parseInt(duration, 10) || 0 } : video
    );
    setPlaylist(newPlaylist);
  };

  const onPlayerStateChange = (event) => {
    if (event.data === PlayerState.PLAYING) {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
      const currentVideoIndex = playlist.findIndex(video => video.youtubeId === currentVideo);
      if (currentVideoIndex !== -1) {
        const currentVideoData = playlist[currentVideoIndex];
        timeoutRef.current = setTimeout(() => {
          const nextVideoIndex = (currentVideoIndex + 1) % playlist.length;
          setCurrentVideo(playlist[nextVideoIndex].youtubeId);
        }, currentVideoData.duration * 1000);
      }
    }
  };

  const opts = {
    height: '390',
    width: '640',
    playerVars: {
      autoplay: 1,
    },
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col items-center p-4 sm:p-6 md:p-8">
      <div className="w-full max-w-4xl">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6 sm:mb-8 text-center text-blue-400">Personalization Playlist</h1>
        
        <div className="flex mb-6 shadow-lg">
          <input
            type="text"
            className="flex-grow p-3 bg-gray-800 border border-gray-700 rounded-l-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Enter YouTube URL"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
          />
          <button
            className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-r-lg transition-colors duration-300"
            onClick={addSong}
          >
            Add
          </button>
        </div>

        {currentVideo && (
          <div className="mb-6 shadow-2xl rounded-lg overflow-hidden">
            <div className="aspect-w-16 aspect-h-9">
              <YouTube videoId={currentVideo} opts={opts} onStateChange={onPlayerStateChange} className="w-full h-full" />
            </div>
          </div>
        )}

        <div className="bg-gray-800 p-4 sm:p-6 rounded-lg shadow-lg">
          <h2 className="text-2xl font-bold mb-4 text-blue-300">Playlist</h2>
          <ul className="space-y-3">
            {playlist.map((video) => (
              <li key={video.id} className="flex items-center p-3 bg-gray-700 rounded-lg shadow-md transition-transform hover:scale-105">
                <span className="flex-grow font-semibold truncate pr-4">{video.title}</span>
                <input
                  type="number"
                  value={video.duration}
                  onChange={(e) => updateDuration(video.id, e.target.value)}
                  className="w-24 p-2 bg-gray-600 border border-gray-500 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <button
                  onClick={() => setCurrentVideo(video.youtubeId)}
                  className="bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded-md mx-3 transition-colors duration-300"
                >
                  Play
                </button>
                <button
                  onClick={() => deleteSong(video.id)}
                  className="bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-4 rounded-md transition-colors duration-300"
                >
                  Delete
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default App;
