import React, { useContext, useEffect } from 'react'
import loading from '../assets/pikachu_loading.gif'
import PokeContext from '../Context/PokeContext'
import { fetchPokemon } from '../Context/pokeService'

const PokeCard = () => {
   
     const {pokemonData , dispatch  ,scoreData} = useContext(PokeContext) 

       

     const getPokemon = async () => {
          const data = await fetchPokemon()
      dispatch({
        type: "FETCH_POKEMON" ,
        payload: data
      })
     }

     useEffect(() => {
     getPokemon()
       
     },[scoreData])

     if(!pokemonData){
        return(
            <div className='rounded-full p-6 bg-gray-300 flex items-center justify-center'>

                <img className='rounded-full ' src={loading} alt="" />
            </div>
        )
     }

  return (
  <div className='border border-gray-300 p-4 rounded-md flex items-center justify-center '>
          <div className='rounded-full p-6 bg-gray-300 '>
            <img className='h-64'  src={pokemonData.pokemonImage} alt="hhh" />
          </div>
         </div> 
  )
}

export default PokeCard