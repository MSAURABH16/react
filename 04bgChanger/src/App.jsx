import React from 'react'
import {useState} from 'react'

const App = () => {
  const [color, setColor] = useState('olive')
  return (
    <div>
      <div className='h-170 w-full
       justify-content-bottom items-center'
      style={{backgroundColor:color}}>
        <div className='bg-gray-500 flex justify-center items-center bottom space-x-4 rounded-lg'>

        <button className='bg-blue-500 text-white px-4 py-2 rounded-lg' onClick={()=>setColor('blue')}>Blue</button>
        <button className='bg-red-500 text-white px-4 py-2 rounded-lg' onClick={()=>setColor('red')}>Red</button>
        <button className='bg-green-500 text-white px-4 py-2 rounded-lg' onClick={()=>setColor('green')}>Green</button>
        <button className='bg-yellow-500 text-white px-4 py-2 rounded-lg' onClick={()=>setColor('yellow')}>Yellow</button>
        <button className='bg-purple-500 text-white px-4 py-2 rounded-lg' onClick={()=>setColor('purple')}>Purple</button>

      </div>
      {color === 'blue' && <h1 className='text-3xl text-blue-500 font-bold'>You have selected Blue color</h1>}
      {color === 'red' && <h1 className='text-3xl text-red-500 font-bold'>You have selected Red color</h1>}
      {color === 'green' && <h1 className='text-3xl text-green-500 font-bold'>You have selected Green color</h1>}
      {color === 'yellow' && <h1 className='text-3xl text-yellow-500 font-bold'>You have selected Yellow color</h1>}
      {color === 'purple' && <h1 className='text-3xl text-purple-500 font-bold'>You have selected Purple color</h1>}

      </div>
      
    </div>
  )
}

export default App