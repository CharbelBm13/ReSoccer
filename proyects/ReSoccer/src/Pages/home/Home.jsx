import {useEffect, useState} from "react";
import {getImages} from "./services/images.js";
import {Header} from "../../components/Header.jsx";
import {Footer} from "../../components/Footer.jsx";

import "../../Css/home.css";
//import {getImages} from "../backend/sections/images/images.service.js";

export function Home() {

    const [images, setImages] = useState([]);
    
    useEffect(() => {
         getImages().then(images => setImages(images))      
}   , []) // Se ejecuta unicamente cada vez que se renderice el componente.



return (
  <div className="page">
    <Header />

    <main className="home">
      <h1>Home</h1>

      <div>
        {images.map(image => (
          <img key={image.id} src={image.img_url} alt="Imagen" />
        ))}
      </div>

      <p style = {{width: "50%"}}>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Consequatur consectetur atque ratione enim. Distinctio explicabo eligendi modi quae sunt. Dicta asperiores labore iusto magni quaerat quam recusandae dolor rerum molestiae? Lorem ipsum dolor sit amet consectetur adipisicing elit. Adipisci similique at nihil fugiat reiciendis ut voluptatibus cumque quia expedita illo velit esse doloremque, repellendus deserunt in enim earum. Dolorem, ex!</p>
    </main>

    <Footer/>
  </div>
)

}

