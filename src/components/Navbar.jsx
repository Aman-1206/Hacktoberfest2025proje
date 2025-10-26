import React from 'react'
import "./Navbar.css"
import { useState } from 'react'
const Navbar = (props) => {
    return (
        <div>
            <nav>
                <div className="logo">{props.brand}</div>
                <div className="links">
                    <ul>
                        <li>Home</li>
                        <li>About</li>
                        <li>Blogs</li>
                        <li>contact Us!</li>
                    </ul>
                </div>
            </nav>
        </div>
    )
}

export default Navbar
