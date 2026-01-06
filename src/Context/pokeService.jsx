const pokemonList = [
  "Pikachu",
  "Charizard",
  "Bulbasaur",
  "Squirtle",
  "Gengar",
  "Eevee",
  "Snorlax",
  "Mewtwo",
  "Dragonite",
  "Jigglypuff",

  "Chikorita",
  "Cyndaquil",
  "Totodile",
  "Lugia",
  "Ho-Oh",
  "Umbreon",
  "Espeon",
  "Tyranitar",
  "Scizor",
  "Celebi",

  "Treecko",
  "Torchic",
  "Mudkip",
  "Rayquaza",
  "Groudon",
  "Kyogre",
  "Blaziken",
  "Gardevoir",
  "Metagross",
  "Latios",

  "Turtwig",
  "Chimchar",
  "Piplup",
  "Lucario",
  "Garchomp",
  "Darkrai",
  "Dialga",
  "Palkia",
  "Infernape",
  "Leafeon",

  "Snivy",
  "Tepig",
  "Oshawott",
  "Zekrom",
  "Reshiram",
  "Hydreigon",
  "Haxorus",
  "Zoroark",
  "Volcarona",
  "Genesect",

  "Chespin",
  "Fennekin",
  "Froakie",
  "Greninja",
  "Sylveon",
  "Xerneas",
  "Yveltal",
  "Goodra",
  "Noivern",
  "Aegislash",

  "Rowlet",
  "Litten",
  "Popplio",
  "Decidueye",
  "Incineroar",
  "Primarina",
  "Solgaleo",
  "Lunala",
  "Mimikyu",
  "Lycanroc",

  "Grookey",
  "Scorbunny",
  "Sobble",
  "Cinderace",
  "Rillaboom",
  "Inteleon",
  "Zacian",
  "Zamazenta",
  "Dragapult",
  "Corviknight",

  "Sprigatito",
  "Fuecoco",
  "Quaxly",
  "Meowscarada",
  "Skeledirge",
  "Quaquaval",
  "Koraidon",
  "Miraidon",
  "Ceruledge",
  "Armarouge",
    "Pikachu",
  "Charizard",
  "Bulbasaur",
  "Squirtle",
  "Gengar",
  "Eevee",
  "Snorlax",
  "Mewtwo",
  "Dragonite",
  "Jigglypuff",

  "Chikorita",
  "Cyndaquil",
  "Totodile",
  "Lugia",
  "Ho-Oh",
  "Umbreon",
  "Espeon",
  "Tyranitar",
  "Scizor",
  "Celebi",

  "Treecko",
  "Torchic",
  "Mudkip",
  "Rayquaza",
  "Groudon",
  "Kyogre",
  "Blaziken",
  "Gardevoir",
  "Metagross",
  "Latios",

  "Turtwig",
  "Chimchar",
  "Piplup",
  "Lucario",
  "Garchomp",
  "Darkrai",
  "Dialga",
  "Palkia",
  "Infernape",
  "Leafeon",

  "Snivy",
  "Tepig",
  "Oshawott",
  "Zekrom",
  "Reshiram",
  "Hydreigon",
  "Haxorus",
  "Zoroark",
  "Volcarona",
  "Genesect",

  "Chespin",
  "Fennekin",
  "Froakie",
  "Greninja",
  "Sylveon",
  "Xerneas",
  "Yveltal",
  "Goodra",
  "Noivern",
  "Aegislash",

  "Rowlet",
  "Litten",
  "Popplio",
  "Decidueye",
  "Incineroar",
  "Primarina",
  "Solgaleo",
  "Lunala",
  "Mimikyu",
  "Lycanroc",

  "Grookey",
  "Scorbunny",
  "Sobble",
  "Cinderace",
  "Rillaboom",
  "Inteleon",
  "Zacian",
  "Zamazenta",
  "Dragapult",
  "Corviknight",

  "Sprigatito",
  "Fuecoco",
  "Quaxly",
  "Meowscarada",
  "Skeledirge",
  "Quaquaval",
  "Koraidon",
  "Miraidon",
  "Ceruledge",
  "Armarouge"

];

export default pokemonList;

const generateRandomNum = () => {
    return Math.floor(Math.random() * 123 )
}



export const fetchPokemon = async () => {
   
    let num  = generateRandomNum()
   const response = await fetch(`https://pokeapi.co/api/v2/pokemon/` + num)
  const data = await response.json()
  
       
       let firstOption = pokemonList[Math.floor(Math.random() * 99)] 
       let secondOption = pokemonList[Math.floor(Math.random() * 99)] 
       let thirdOption = pokemonList[Math.floor(Math.random() * 99)] 
       let fourthOption = pokemonList[Math.floor(Math.random() * 99)] 
       
     const pokemonNames = [firstOption , secondOption, thirdOption , fourthOption]
     
     pokemonNames[Math.floor(Math.random() * 3)] = data.name
     
       const pokemonData = {pokemonName :data.name ,
       pokemonImage: data.sprites.other.dream_world.front_default , 
       pokemonNames: pokemonNames
    }
     console.log(pokemonData); 
     
       
            
     
  return pokemonData
    
  
    
}