import React from 'react'
import Button from './Button'
const Controller = (props) => {
  return (
    <div className="bg-gray-500 h-10 flex justify-center items-center rounded-lg space-x-4">
        <Button color="bg-blue-500" text="Blue" onClick={() => props.onColorChange('bg-blue-500')} />
        <Button color="bg-green-500" text="Green" onClick={() => props.onColorChange('bg-green-500')} />
        <Button color="bg-red-500" text="Red" onClick={() => props.onColorChange('bg-red-500')} />
    </div>
  )
}

export default Controller