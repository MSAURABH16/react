import React from 'react'
const Button = (props) => {
  return (
    <div className={`${props.color} h-6 flex justify-center items-center rounded-lg border-2 border-black w-20 cursor-pointer hover:scale-110 transition-transform duration-300`} onClick={props.onClick}>
      {props.text}
    </div>
  )
}

export default Button