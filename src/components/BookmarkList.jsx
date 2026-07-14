import React from 'react';

export default function BookmarkList({ bookmarks, gotoBookmark }) {
  return (
    <div className="bookmark-container">
      <h2>📌 Bookmarks</h2>

      {bookmarks.length === 0 ? (
        <p className="empty-message">No bookmarks added yet.</p>
      ) : (
        bookmarks.map((bookmark) => (
          <div className="bookmark-card" key={bookmark.id}>
            <div>
              <h3>{bookmark.title}</h3>
              <p>
                Resume at <strong>{Math.floor(bookmark.time)}</strong> seconds
              </p>
            </div>

            <button
              className="resume-btn"
              onClick={() => gotoBookmark(bookmark.time)}
            >
              ▶ Resume
            </button>
          </div>
        ))
      )}
    </div>
  );
}
