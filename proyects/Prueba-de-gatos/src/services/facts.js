
const cat_fact_url = 'https://catfact.ninja/fact'

export const takeFact = () => {
    
    return fetch(cat_fact_url)
      .then(res => res.json())
      .then(data => {
        const { fact } = data
        return fact;
      })

}


export const takeImage = (cat_image_url) => {
    return fetch(cat_image_url)
          .then(res => res.json())
          .then(data => {
            const { url } = data
            return url;
          })
}