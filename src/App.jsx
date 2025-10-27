import React, { useState, useEffect } from 'react';
import YouTube from 'react-youtube';

function App() {
  const [url, setUrl] = useState('');
  const [playlist, setPlaylist] = useState([]);
  const [currentVideo, setCurrentVideo] = useState(null);

  useEffect(() => {
    const savedPlaylist = localStorage.getItem('playlist');
    if (savedPlaylist) {
      setPlaylist(JSON.parse(savedPlaylist));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('playlist', JSON.stringify(playlist));
  }, [playlist]);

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
          <YouTube videoId={currentVideo} opts={opts} />
        </div>
      )}

      <div>
        <h2 className="text-xl font-bold mb-2">Playlist</h2>
        <ul className="list-disc pl-5">
          {playlist.map((video) => (
            <li
              key={video.id}
              className="cursor-pointer hover:text-blue-500"
              onClick={() => setCurrentVideo(video.youtubeId)}
            >
              {video.title}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default App;
