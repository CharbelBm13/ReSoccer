import { useState,useEffect } from "react"
import {takeImage} from '../services/facts.js'


export function useCatImage({fact}) {
  const [img, setImg] = useState()

  useEffect(() => { 
    if (!fact) return 
      const threefirstWords = fact.split(' ').slice(0, 3).join(' ')
      const cat_image_url = `https://cataas.com/cat/says/${threefirstWords}?size=50&color=red&json=true`
      takeImage(cat_image_url).then(newImg => setImg(newImg))
  }, [fact])


  return {img}

}