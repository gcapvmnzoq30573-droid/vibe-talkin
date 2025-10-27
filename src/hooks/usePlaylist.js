import { useState, useEffect, useRef } from 'react';

const usePlaylist = () => {
  const [playlist, setPlaylist] = useState([]);
  const [currentVideo, setCurrentVideo] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const timeoutRef = useRef(null);

  // Load playlist from LocalStorage on app start
  useEffect(() => {
    try {
      const savedPlaylist = localStorage.getItem('playlist');
      if (savedPlaylist) {
        const parsedPlaylist = JSON.parse(savedPlaylist);
        setPlaylist(parsedPlaylist);
        if (parsedPlaylist.length > 0 && !currentVideo) {
          setCurrentVideo(parsedPlaylist[0].youtubeId);
        }
      }
    } catch (e) {
      console.error("Failed to load playlist from local storage", e);
      setError("Could not load playlist.");
    } finally {
      setLoading(false);
    }
  }, []);

  // Save playlist to LocalStorage whenever it changes
  useEffect(() => {
    try {
      localStorage.setItem('playlist', JSON.stringify(playlist));
    } catch (e) {
      console.error("Failed to save playlist to local storage", e);
      setError("Could not save playlist.");
    }
  }, [playlist]);

  // Extract YouTube ID from URL
  const getYoutubeId = (url) => {
    const youtubeIdRegex = /(?:https?:\/\/(?:www\.)?)?(?:youtube\.com\/(?:[^/\n\s]+\/\S+\/|(?:v|e(?:mbed)?)\/|\S*?[?&]v=)|youtu\.be\/)([a-zA-Z0-9_-]{11})/;
    const match = url.match(youtubeIdRegex);
    return match ? match[1] : null;
  };

  // Fetch video title from YouTube (using noembed.com as a proxy)
  const fetchVideoTitle = async (youtubeId) => {
    try {
      const response = await fetch(`https://noembed.com/embed?url=https://www.youtube.com/watch?v=${youtubeId}`);
      const data = await response.json();
      return data.title || `Video ${youtubeId}`; // Fallback title
    } catch (e) {
      console.error("Failed to fetch video title", e);
      return `Video ${youtubeId}`; // Fallback title on error
    } 
  };

  // Add song to playlist
  const addSong = async (url) => {
    setError('');
    const youtubeId = getYoutubeId(url);

    if (youtubeId) {
      if (!playlist.find(video => video.youtubeId === youtubeId)) {
        const title = await fetchVideoTitle(youtubeId); // Fetch title
        const newVideo = {
          id: Date.now(),
          youtubeId,
          title,
          duration: 30, // Default duration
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
  };

  // Delete song from playlist
  const deleteSong = (id) => {
    const deletedVideo = playlist.find(video => video.id === id);
    const newPlaylist = playlist.filter(video => video.id !== id);
    setPlaylist(newPlaylist);

    if (deletedVideo && currentVideo === deletedVideo.youtubeId) {
      playNextVideo();
    }
  };

  // Update song duration
  const updateDuration = (id, duration) => {
    const newPlaylist = playlist.map(video =>
      video.id === id ? { ...video, duration: parseInt(duration, 10) || 0 } : video
    );
    setPlaylist(newPlaylist);
  };
  
  // Play a specific video
  const playVideo = (youtubeId) => {
    setCurrentVideo(youtubeId);
  };

  // Play next video in playlist
  const playNextVideo = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    const currentIndex = playlist.findIndex(v => v.youtubeId === currentVideo);
    const nextIndex = (currentIndex + 1) % playlist.length;
    if (playlist.length > 0) {
      setCurrentVideo(playlist[nextIndex].youtubeId);
    } else {
      setCurrentVideo(null);
    }
  };

  // YouTube player event handler for state change
  const onPlayerStateChange = (event) => {
    if (event.data === window.YT.PlayerState.PLAYING) {
      const currentVideoData = playlist.find(v => v.youtubeId === currentVideo);
      if (currentVideoData && currentVideoData.duration > 0) {
        timeoutRef.current = setTimeout(() => {
          playNextVideo();
        }, currentVideoData.duration * 1000);
      }
    } else {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    }
  };

  // YouTube player event handler for video end
  const onPlayerEnd = () => {
    playNextVideo();
  };

  return {
    playlist,
    currentVideo,
    error,
    loading,
    addSong,
    deleteSong,
    updateDuration,
    playVideo,
    playNextVideo,
    onPlayerStateChange,
    onPlayerEnd,
    setCurrentVideo, // Expose setCurrentVideo for initial load
    timeoutRef, // Expose timeoutRef for player component to manage
  };
};

export default usePlaylist;
