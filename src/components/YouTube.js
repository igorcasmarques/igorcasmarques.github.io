import React from 'react';

export default function YouTube({id, title = 'YouTube video'}) {
  return (
    <iframe
      className="youtube-video"
      src={`https://www.youtube.com/embed/${id}`}
      title={title}
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
      allowFullScreen
    />
  );
}