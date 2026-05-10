import React from 'react'
import { navLinks } from '../constants'
export const Navbar = () => {
  return (
    <header>
        <nav>
            <img src="/logo.svg" alt="Apple logo" />

           <ul>
             {navLinks.map(({label}  )=>{
                return(
                    <li key={label}>
                        <a href={label}>{label}</a></li>
                )
            })}
           </ul>

           <div className="flex-center gap-3">
              <buttton>
                <img src="/search.svg" alt="search" />
              </buttton>
              <buttton>
                <img src="/cart.svg" alt="Cart" />
              </buttton>
            </div> 
        </nav>
         </header>
  )
}
