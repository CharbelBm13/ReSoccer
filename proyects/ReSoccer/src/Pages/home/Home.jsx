import {useEffect, useState} from "react";
import {getImages} from "./services/images.js";
import {Header} from "../../components/Header.jsx";
import {Footer} from "../../components/Footer.jsx";

import "../../Css/home.css";
//import {getImages} from "../backend/sections/images/images.service.js";

export function Home() {

    const [images, setImages] = useState([]);
    const [currentImage, setCurrentImage] = useState (0);

    
    useEffect(() => {
         getImages().then(images => setImages(images)) 
    } , []) // Se ejecuta unicamente cada vez que se renderice el componente.


    useEffect (() =>{

      if(images.length === 0) return //en caso de que el array de las imagenes por x o y este vacio, no hara nada nunca

      const intervalo = setInterval(() =>{
        setCurrentImage ((prev) => (prev + 1) %  images.length);
      }, 5000)

      return () => clearInterval (intervalo)

    },[images])


return (
  <div className="page">
    <Header />

    <main className="home">

      <div className="home-images">

        {images.map((image, index) => (
            <img
                key={image.id}
                src={image.img_url}
                className={`background-image ${
                    index === currentImage ? "active" : ""
                }`}
                alt=""
            />
        ))}

      </div>

       <div className="home-overlay"></div>

      {/*<p style = {{width: "50%"}}>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Consequatur consectetur atque ratione enim. Distinctio explicabo eligendi modi quae sunt. Dicta asperiores labore iusto magni quaerat quam recusandae dolor rerum molestiae? Lorem ipsum dolor sit amet consectetur adipisicing elit. Adipisci similique at nihil fugiat reiciendis ut voluptatibus cumque quia expedita illo velit esse doloremque, repellendus deserunt in enim earum. Dolorem, ex!</p>*/}
    </main>

    <Footer/>
  </div>
)

}

