import React, { useState, useEffect, useRef } from 'react';
import YouTube from 'react-youtube';

function App() {
  const [url, setUrl] = useState('');
  const [playlist, setPlaylist] = useState([]);
  const [currentVideo, setCurrentVideo] = useState(null);
  const timeoutRef = useRef(null);

  useEffect(() => {
    const savedPlaylist = localStorage.getItem('playlist');
    if (savedPlaylist) {
      setPlaylist(JSON.parse(savedPlaylist));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('playlist', JSON.stringify(playlist));
  }, [playlist]);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const addSong = () => {
    const youtubeIdRegex = /(?:https?:\/\/)?(?:www\.)?(?:youtube\.com\/(?:[^\/\n\s]+\/\S+\/|(?:v|e(?:mbed)?)\/|\S*?[?&]v=)|youtu\.be\/)([a-zA-Z0-9_-]{11})/;
    const match = url.match(youtubeIdRegex);
    const youtubeId = match ? match[1] : null;

    if (youtubeId && !playlist.find(video => video.youtubeId === youtubeId)) {
      const newVideo = {
        id: Date.now(),
        youtubeId,
        title: `Video ${playlist.length + 1}`,
        duration: 30,
      };
      const newPlaylist = [...playlist, newVideo];
      setPlaylist(newPlaylist);
      if (!currentVideo) {
        setCurrentVideo(newVideo.youtubeId);
      }
    }
    setUrl('');
  };

  const deleteSong = (id) => {
    setPlaylist(playlist.filter(video => video.id !== id));
  };

  const updateDuration = (id, duration) => {
    const newPlaylist = playlist.map(video =>
      video.id === id ? { ...video, duration: parseInt(duration, 10) } : video
    );
    setPlaylist(newPlaylist);
  };

  const onPlayerStateChange = (event) => {
    if (event.data === YouTube.PlayerState.PLAYING) {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
      const currentVideoIndex = playlist.findIndex(video => video.youtubeId === currentVideo);
      if (currentVideoIndex !== -1) {
        const currentVideoData = playlist[currentVideoIndex];
        timeoutRef.current = setTimeout(() => {
          const nextVideoIndex = currentVideoIndex + 1;
          if (nextVideoIndex < playlist.length) {
            setCurrentVideo(playlist[nextVideoIndex].youtubeId);
          } else {
            setCurrentVideo(null);
          }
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
    <div className="container mx-auto p-4">
      <div className="flex mb-4">
        <input
          type="text"
          className="flex-grow p-2 border rounded-l"
          placeholder="Enter YouTube URL"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
        />
        <button
          className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-r"
          onClick={addSong}
        >
          Add
        </button>
      </div>

      {currentVideo && (
        <div className="mb-4">
          <YouTube videoId={currentVideo} opts={opts} onStateChange={onPlayerStateChange} />
        </div>
      )}

      <div>
        <h2 className="text-xl font-bold mb-2">Playlist</h2>
        <ul>
          {playlist.map((video) => (
            <li key={video.id} className="flex items-center mb-2">
              <span className="flex-grow">{video.title}</span>
              <input
                type="number"
                value={video.duration}
                onChange={(e) => updateDuration(video.id, e.target.value)}
                className="w-20 p-1 border rounded mx-2"
              />
              <button
                onClick={() => setCurrentVideo(video.youtubeId)}
                className="bg-green-500 hover:bg-green-700 text-white font-bold py-1 px-2 rounded mr-2"
              >
                Play
              </button>
              <button
                onClick={() => deleteSong(video.id)}
                className="bg-red-500 hover:bg-red-700 text-white font-bold py-1 px-2 rounded"
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default App;
