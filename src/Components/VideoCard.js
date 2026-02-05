import React from 'react';

const VideoCard = ({ info }) => {
  if (!info) return null; // If no data, return nothing

  const { snippet, statistics } = info;
  const { title, thumbnails, channelTitle } = snippet;
  const { viewCount } = statistics;

  return (
    <div className="p-4 shadow-lg border rounded-lg w-[300px]">
      <img src={thumbnails.medium.url} alt="thumbnail" className="rounded-lg w-full" />
      <ul className="mt-2">
        <li className="font-bold">{title}</li>
        <li className="text-gray-600">{channelTitle}</li>
        <li className="text-gray-500">{viewCount} views</li>
      </ul>
    </div>
  );
};

export default VideoCard;
