import React from'react'
import '../styles/Header.css'

export default function Header(){
      const currentDate = new Date().toLocaleDateString('fr-FR')
//const styleBizerte={  backgroundColor:"green",
     //   color:"white",
      //  boxShadow:"2px 2px 2px black"}
//const styleSousse={  backgroundColor:"blue",
     //   color:"white",
      //  boxShadow:"2px 2px 2px black"}
//const weather={ville:"Sousse",
         //   temperature:"45°C"}
    return (
        <header className='light-header'>
                  <h1 className='.header-title'> My weather APP</h1>
                  <div className='header-date'>{currentDate}</div>
    </header>
    )
}