import { useState,useEffect } from "react"
import './App.css'
import {takeFact} from './services/facts.js'
import {useCatImage} from './hooks/useCatImage.js'

//const cat_fact_url = 'https://catfact.ninja/fact'
//const cat_image_url = `https://cataas.com/cat/says/${firstWord}?fontSize=:size&fontColor=:color&json=true`


export function App() {

  const [fact, setFact] = useState()
  const {img} = useCatImage({fact})

  useEffect(() => {
    takeFact().then(newFact => setFact(newFact))
  
  }, [])

    const handleClick = () => {
      takeFact().then(newFact => setFact(newFact))
    }

  return (
    <main>

        <h1>Prueba de gatos</h1>
        <button onClick={handleClick}>new fact</button>
        {fact && <p>{fact}</p>}
        {img && <img src={img} alt="Cat" />}

    </main>
      

  )
}