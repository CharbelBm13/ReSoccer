import {useEffect, useState} from "react";
import {getImages} from "./services/images.js";
import {Header} from "../../components/Header.jsx";
import {Footer} from "../../components/Footer.jsx";
import {getFields} from "./services/getFields.js";

import { GrMapLocation } from "react-icons/gr";
import { RxPeople } from "react-icons/rx";
import { TbClockHour9 } from "react-icons/tb";


import "../../Css/home.css";
//import {getImages} from "../backend/sections/images/images.service.js";

export function Home() {

    const [images, setImages] = useState([]);
    const [currentImage, setCurrentImage] = useState (0);
    const [fields, setFields] = useState([]);

    
    useEffect(() => {
        getImages().then(images => setImages(images)) 
    } , []) // Se ejecuta unicamente cada vez que se renderice el componente para asi obtener los datos de los campos.

    useEffect(() => {
         getFields().then(fields => setFields(fields)) 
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
      <section className="home-hero">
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

       <div className="home-overlay">
          <div className="home-description">
            <p className="home-title">Reserva tu campo online 24/7</p>
            <h1>Reserva tu campo de Futbol al instante</h1>
            <p>Encuentra el campo que más se ajuste a tus necesidades, sin importar la hora o el día.</p>
          </div>
       </div>
      </section>
      

      <div className = "home-fields">
        <h1>Campos Disponibles</h1>
        <p>Nuestros campos de futbol están disponibles para ti.</p>
        <div className="home-fields-container">
          {fields.map((field) => (
            <div key={field.id} className="home-field-card">
              <img src={field.img_url} alt={field.name} />

              <div className="home-field-card-title">
                <h3>{field.name}</h3>
                <p>{field.price}€/hora</p>
              </div>
              <div className="home-field-card-description">
                <p className="logo"><GrMapLocation style={{ width: '20px', height: '20px',color: '#6EC1E4' }} /> {field.location}</p>
                <p className="logo"><RxPeople style={{ width: '20px', height: '20px',color: '#6EC1E4' }} /> {field.players} jugadores</p>
                <p className="logo"><TbClockHour9 style={{ width: '20px', height: '20px',color: '#6EC1E4' }} /> Reserva por horas</p>
              </div>
            </div>
          ))}
        </div>
      </div>

    </main>

    <Footer/>
  </div>
)

}

