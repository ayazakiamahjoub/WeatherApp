import React from 'react'
import "../styles/search.css"

export default function SearchBar(){
    return (
        <div className="search-container">
            <form className="search-form">
                <input 
                    type="text" 
                    placeholder="Entrez une ville"
                    className="search-input"
                />
                <button type="submit" className="search-button">OK</button>
            </form>
        </div>
    )
}