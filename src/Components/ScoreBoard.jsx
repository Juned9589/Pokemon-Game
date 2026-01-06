import React, { useContext } from 'react'
import pokeBall from '../assets/pokeBall.png'
import PokeContext from '../Context/PokeContext'

const ScoreBoard = () => {

   const {scoreData} = useContext(PokeContext)

  return (
        <div className='my-6 flex items-center justify-between'>
            <h1 className='text-xl font-bold'>Score :{scoreData.score} </h1>
            <ul className='flex items-center justify-between space-x-2'>
              {
                scoreData.life === 3 ? (
                  <>
                     <li> 
                <img className='h-10' src={pokeBall} alt="" />
              </li>
                <li>
                <img className='h-10' src={pokeBall} alt="" />
              </li>
                <li>
                <img className='h-10' src={pokeBall} alt="" />
              </li>
                  </>
                ): scoreData.life === 2 ? (
                  <>
                     <li> 
                <img className='h-10' src={pokeBall} alt="" />
              </li>
                <li>
                <img className='h-10' src={pokeBall} alt="" />
              </li>
               
                  </>
                ): scoreData.life === 1 ? (
                  <>
                   <li>
                <img className='h-10' src={pokeBall} alt="" />
              </li>
                  </>
                ): (
                    <li>
               <h1 className='font-bold text-2xl text-red-500'>Game Over! </h1>
              </li>
                )
              }
            </ul>
          
          </div>
  )
}

export default ScoreBoard