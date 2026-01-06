import React, { useContext } from 'react'

import ScoreBoard from './Components/ScoreBoard'
import PokeCard from './Components/PokeCard'
import Navbar from './Components/Navbar'
import AnswerCard from './Components/AnswerCard'
import PokeContext from './Context/PokeContext'
import WinnerCard from './Components/WinnerCard'
import LoserCard from './Components/LoserCard'

const App = () => {
    
   const {scoreData} = useContext(PokeContext)

   
  return (
    <>
       <Navbar/>
      <div className='p-8 '>
        <ScoreBoard/>
     {
      scoreData.score === 100 ? (
        <>
          <WinnerCard/>
        </>
       
      ) : scoreData.life <= 0 ? (
        <>
        <LoserCard/>
        </>
      ): (
             <>
      <PokeCard/>
      <h1 className='text-center my-4 text-4xl font-bold'>Ye Konsa Pokemon He </h1>
      <AnswerCard/>
      </>
     )
    }   
            

      </div>
         
     
 

        
    </>
  )
}

export default App