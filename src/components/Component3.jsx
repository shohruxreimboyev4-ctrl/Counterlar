import React, { useContext } from 'react'
import { Context } from '../App'

const Component3 = () => {
    const {setCount} = useContext(Context)
  return (
    <div className='border p-4'>
        <h2>Component3</h2>
        <button onClick={() => setCount((prev) => prev + 1 )}>+</button>
        <button onClick={() => setCount((prev) => prev - 1 )}>-</button>
    </div>
  )
}

export default Component3