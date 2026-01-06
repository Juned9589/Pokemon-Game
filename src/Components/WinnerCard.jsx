import React, { useEffect } from 'react'
import winner from '../assets/pikachu_winner.gif'
import { useWindowSize } from 'react-use'
import Confetti from 'react-confetti'

const WinnerCard = () => {
     
    const { width, height } = useWindowSize()

    const reloadGame = () => {
        window.location.href = "/"
    }
    
      useEffect(() => {
         
        setTimeout(() => {
            reloadGame()
        }, 5000);
         
      }, [])
     

  return (
 <>
        <Confetti
      width={width}
      height={height}
    />
    <div className='p-4 border border-gray-300 rounded-md flex flex-col items-center justify-center'>
     <img src={winner} alt="" />
        <h1 className='text-center font-bold text-4xl text-green-500 my-4'>You Are Winner </h1>
        <button onClick={reloadGame} className='bg-red-500 hover:bg-red-600 text-white font-bold p-2 rounded-md w-full cursor-pointer'>Play Again</button>
    </div>
 </>
  )
}

export default WinnerCard