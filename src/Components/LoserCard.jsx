import React from 'react'
import loser from '../assets/pikachu_loser.gif'

const LoserCard = () => {
    const reloadGame = () => {
         window.location.href = "/"
     }
 
   return (
     <div className='p-4 border border-gray-300 rounded-md flex flex-col items-center justify-center'>
      <img className='rounded-md' src={loser} alt="" />
         <h1 className='text-center font-bold text-4xl text-red-500 my-4'>You Lose The Game! </h1>
         <button onClick={reloadGame} className='bg-red-500 hover:bg-red-600 text-white font-bold p-2 rounded-md w-full cursor-pointer'>Play Again</button>
     </div>
   )
}

export default LoserCard