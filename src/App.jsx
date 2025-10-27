import React, { useState } from 'react';
import YouTube from 'react-youtube';

function App() {
  const [url, setUrl] = useState('');
  const [playlist, setPlaylist] = useState([]);
  const [currentVideo, setCurrentVideo] = useState(null);

  const handleAdd = () => {
    try {
      const videoId = new URL(url).searchParams.get('v');
      if (videoId && !playlist.find(video => video.id === videoId)) {
        const newVideo = { id: videoId, title: `Video ${playlist.length + 1}` };
        setPlaylist([...playlist, newVideo]);
        if (!currentVideo) {
          setCurrentVideo(newVideo.id);
        }
      }
      setUrl('');
    } catch (error) {
      console.error("Invalid YouTube URL", error);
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
          onClick={handleAdd}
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
              onClick={() => setCurrentVideo(video.id)}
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
