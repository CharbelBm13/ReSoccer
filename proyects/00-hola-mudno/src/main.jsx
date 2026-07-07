import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import React from 'react'
import { App } from './App.jsx'
import './Index.css'


const root = createRoot(document.getElementById('root'))

const Button = ({text}) => {

  return (<button>{text}</button>)

}

root.render(

  <App/>
  
)
