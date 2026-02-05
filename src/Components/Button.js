import React from 'react'

const Button = (props) => {
  return (
    <div>
        <button className='px-5 m-2 py-2 rounded-lg bg-gray-300'>{props.name}</button>
    </div>
  )
}

export default Button