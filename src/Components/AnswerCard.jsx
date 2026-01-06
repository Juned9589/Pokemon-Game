import React, { useContext } from 'react'
import PokeContext from '../Context/PokeContext'

const AnswerCard = () => {

  const { pokemonData , dispatch } = useContext(PokeContext)

  const submitAnswer = (e) => {
     
    if(pokemonData.pokemonName === e.target.value){
      
      // increase score
      dispatch({
        type : "INCREASE_SCORE",

      })
      
    }else{
     //DECREASE_SCORE

     dispatch({
      type: "DECREASE_LIFE"
     })
      
    }

  }

  return (
    <div className='p-4 rounded-md border border-gray-300 grid grid-cols-2 gap-4'>

      {
        pokemonData?.pokemonNames.map((pokemon, index) => {
          return (
            <button onClick={(e) => submitAnswer(e)} key={index} value={pokemon} className='bg-black text-white p-2 rounded-lg hover:bg-yellow-500 cursor-pointer font-bold text-lg active:bg-green-500'>{pokemon.toUpperCase()}</button>
          )
        })
      }


    </div>
  )
}

export default AnswerCard