import React from 'react'
import '../css/Header.css'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faClock } from '@fortawesome/free-solid-svg-icons'

function Header() {
    return (
        <header>
            <div className="logo">
                <FontAwesomeIcon icon={faClock} className='clock-icon'/>
                <span className='logo-txt'>GLOBAL CLOCK</span>
            </div>
        </header>
    )
}

export default Header
