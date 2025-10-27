import React, { useState, useEffect } from 'react';
import YouTube from 'react-youtube';

function App() {
  const [url, setUrl] = useState('');
  const [playlist, setPlaylist] = useState([]);
  const [currentVideo, setCurrentVideo] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  // 1. 앱 시작 시 LocalStorage에서 플레이리스트 불러오기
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

  // 2. 'playlist' 상태가 변경될 때마다 LocalStorage에 자동 저장
  useEffect(() => {
    try {
      localStorage.setItem('playlist', JSON.stringify(playlist));
    } catch (e) {
      console.error("Failed to save playlist to local storage", e);
      setError("Could not save playlist.");
    }
  }, [playlist]);

  // 3. 유튜브 URL에서 비디오 ID 추출하는 함수
  const getYoutubeId = (url) => {
    const youtubeIdRegex = /(?:https?:\/\/)?(?:www\.)?(?:youtube\.com\/(?:[^\/\n\s]+\/\S+\/|(?:v|e(?:mbed)?)\/|\S*?[?&]v=)|youtu\.be\/)([a-zA-Z0-9_-]{11})/;
    const match = url.match(youtubeIdRegex);
    return match ? match[1] : null;
  }

  // 4. '추가' 버튼 클릭 시 노래 추가
  const addSong = () => {
    setError('');
    const youtubeId = getYoutubeId(url);

    if (youtubeId) {
      if (!playlist.find(video => video.youtubeId === youtubeId)) {
        const newVideo = {
          id: Date.now(),
          youtubeId,
          title: `Video ${playlist.length + 1}`, // (시간 없으니 제목은 임시로)
          duration: 30, // 기본 재생 시간 30초
        };
        const newPlaylist = [...playlist, newVideo];
        setPlaylist(newPlaylist);
        
        // 플레이리스트에 첫 곡이 추가되면 자동으로 재생
        if (!currentVideo) {
          setCurrentVideo(newVideo.youtubeId);
        }
      } else {
        setError("This video is already in the playlist.");
      }
    } else {
      setError("Invalid YouTube URL. Please enter a valid URL.");
    }
    setUrl(''); // 입력창 비우기
  };

  // 5. '삭제' 버튼 클릭 시 노래 삭제
  const deleteSong = (id) => {
    setPlaylist(playlist.filter(video => video.id !== id));
  };

  // 6. '재생 시간' input 변경 시
  const updateDuration = (id, duration) => {
    const newPlaylist = playlist.map(video =>
      video.id === id ? { ...video, duration: parseInt(duration, 10) || 0 } : video
    );
    setPlaylist(newPlaylist);
  };
  
  // 7. 'Play' 버튼 클릭 시 (이게 핵심)
  const playVideo = (youtubeId) => {
    setCurrentVideo(youtubeId);
  }

  // 8. YouTube 플레이어 옵션
  const opts = {
    height: '390',
    width: '640',
    playerVars: {
      autoplay: 1, // 'Play' 버튼 누르면 자동 재생
    },
  };

  if (loading) {
    return <div className="min-h-screen bg-gray-900 text-white flex items-center justify-center">Loading...</div>
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col items-center p-4 sm:p-6 md:p-8">
      <div className="w-full max-w-4xl">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6 sm:mb-8 text-center text-blue-400">Vibe Talkin</h1>
        
        {/* URL 입력창 */}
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

        {/* 에러 메시지 표시 */}
        {error && <p className="text-red-400 text-center mb-4">{error}</p>}

        {/* 유튜브 플레이어 */}
        {currentVideo && (
          <div className="mb-6 shadow-2xl rounded-lg overflow-hidden">
            <div className="aspect-w-16 aspect-h-9">
              {/* 여기서 'key' 속성이 매우 중요합니다.
                key={currentVideo}를 넣어줘야 'Play' 버튼을 누를 때마다 
                플레이어가 새로 렌더링되면서 'autoplay: 1' 옵션이 다시 실행됩니다.
              */}
              <YouTube 
                videoId={currentVideo} 
                opts={opts} 
                className="w-full h-full"
                key={currentVideo} 
              />
            </div>
          </div>
        )}

        {/* 플레이리스트 목록 */}
        <div className="bg-gray-800 p-4 sm:p-6 rounded-lg shadow-lg">
          <h2 className="text-2xl font-bold mb-4 text-blue-300">Playlist</h2>
          <ul className="space-y-3">
            {playlist.map((video) => (
              <li key={video.id} className="flex flex-col sm:flex-row items-center p-3 bg-gray-700 rounded-lg shadow-md gap-3">
                
                <span className="flex-grow font-semibold truncate text-center sm:text-left">{video.title} ({video.youtubeId})</span>
                
                <div className="flex items-center gap-3">
                  <input
                    type="number"
                    value={video.duration}
                    onChange={(e) => updateDuration(video.id, e.target.value)}
                    className="w-24 p-2 bg-gray-600 border border-gray-500 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    title="재생 시간(초) - (자동 재생 기능은 제거됨)"
                  />
                  <button
                    onClick={() => playVideo(video.youtubeId)}
                    className="bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded-md transition-colors duration-300"
                  >
                    Play
                  </button>
                  <button
                    onClick={() => deleteSong(video.id)}
                    className="bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-4 rounded-md transition-colors duration-300"
                  >
                    Delete
                  </button>
                </div>

              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default App;