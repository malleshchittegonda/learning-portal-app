import React, { useState, useRef, useEffect } from 'react';
import ReactPlayer from 'react-player';
import BookmarkList from './BookmarkList';

export default function VideoPlayer() {
  const playerRef = useRef(null);

  const [playing, setPlaying] = useState(true);
  const [playedSeconds, setPlayedSeconds] = useState(0);

  const [bookmarks, setBookmarks] = useState(() => {
    const saved = localStorage.getItem('bookmarks');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    const lastPosition = localStorage.getItem('continueWatching');

    if (lastPosition) {
      setTimeout(() => {
        if (playerRef.current) {
          playerRef.current.seekTo(Number(lastPosition), 'seconds');
        }
      }, 500);
    }
  }, []);

  useEffect(() => {
    const disableRightClick = (e) => e.preventDefault();

    const disableKeys = (e) => {
      if (
        e.key === 'PrintScreen' ||
        e.key === 'F12' ||
        (e.ctrlKey && e.shiftKey && e.key === 'I') ||
        (e.ctrlKey && e.key === 'u')
      ) {
        e.preventDefault();
        alert('Screenshot / Developer tools are disabled.');
      }
    };

    document.addEventListener('contextmenu', disableRightClick);
    window.addEventListener('keydown', disableKeys);

    return () => {
      document.removeEventListener('contextmenu', disableRightClick);
      window.removeEventListener('keydown', disableKeys);
    };
  }, []);

  const handleProgress = (state) => {
    setPlayedSeconds(state.playedSeconds);
    localStorage.setItem('continueWatching', state.playedSeconds.toString());
  };

  const addBookmark = () => {
    const bookmark = {
      id: Date.now(),
      title: `Bookmark ${bookmarks.length + 1}`,
      time: playedSeconds,
    };

    const updatedBookmarks = [...bookmarks, bookmark];

    setBookmarks(updatedBookmarks);

    localStorage.setItem('bookmarks', JSON.stringify(updatedBookmarks));
  };

  const gotoBookmark = (time) => {
    if (playerRef.current) {
      playerRef.current.seekTo(time, 'seconds');
      setPlaying(true);
    }
  };

  return (
    <div>
      <ReactPlayer
        ref={playerRef}
        url="https://samplelib.com/lib/preview/mp4/sample-5s.mp4"
        controls
        width="100%"
        height="500px"
        playing={playing}
        onProgress={handleProgress}
      />

      <div
        style={{
          marginTop: '20px',
          display: 'flex',
          gap: '15px',
        }}
      >
        <button onClick={() => setPlaying(!playing)}>
          {playing ? 'Pause' : 'Play'}
        </button>

        <button onClick={addBookmark}>Add Bookmark</button>
      </div>

      <BookmarkList bookmarks={bookmarks} gotoBookmark={gotoBookmark} />
    </div>
  );
}
