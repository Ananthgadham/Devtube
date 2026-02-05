import React from 'react'
import Button from './Button';
const ButtonList = () => {
  const buttons = [
    "All", "Music", "Gaming", "News", "Sports", "Live", 
    "Movies", "Tech", "Comedy", "Education", "Trending"
  ];
  return (
    <div className='grid grid-flow-col'>
     { buttons.map((button,index)=>(
        <Button key={index} name={button} />
      )
      )
    }
    </div>
  )
}

export default ButtonList;