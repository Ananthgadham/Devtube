import React from 'react'
import { useState,useEffect } from 'react';
import api from './utils/constants';
import VideoCard from './VideoCard';
import { Link } from 'react-router-dom';
const VideoContainer = () => {
    const [videos,setVideos]=useState([]);
    useEffect(()=>{
    console.log("useEffect");
    getdata();
     },[])
   const getdata=async ()=>
   {
    const data=await fetch(api);
    const json=await data.json();
    console.log(json);
    setVideos(json.items);
   }
  return (
    <div className='flex flex-wrap'>
      {
        videos.map((video)=>
          <Link to={"/watch?v="+video.id}>
        <VideoCard key={video.id} info={video}/>
        </Link>
        )
      }
    </div>
  )
}

export default VideoContainer;