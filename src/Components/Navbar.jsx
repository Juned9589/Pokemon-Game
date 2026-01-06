import React from 'react'

const Navbar = () => {
  return (
    <nav className='bg-red-600 py-3 px-8 flex items-center justify-between'>
      <h1 className='text-white font-bold text-xl'>Poke <span className='text-yellow-400'>Game</span></h1>
      <h1 className='text-white font-bold text-xl'><span className='text-yellow-400 font-black '>V</span>2.0</h1>
    </nav>
  )
}

export default Navbar