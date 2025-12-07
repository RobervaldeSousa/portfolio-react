import React, { useState } from 'react'
import { HashLink } from 'react-router-hash-link';

const navigation = [
    { name: 'Sobre mim',  link: '#GitHubUser'},
    { name: 'Skills',  link: '#skills'},
    { name: 'Projetos',  link: '#projetos'},
    { name: 'Contato',  link: '#contato'},
]

export const Header = () => {
    const [isActive, setIsActive] =useState(false)

  return (
    <header className='fixed top-0 w-full z-10 flex-1'>
    <nav className={`lg:grid lg:bg-zinc-900 text-white py-1 transition-height duration-500 ease-in-out md:ml-70 lg:m-auto rounded-bl-full lg:rounded-b-none lg:h-16 
            ${isActive ? "h-screen" : "h-16"} 
            ${isActive ? "bg-zinc-900/80" : "h-16"}`}>
        <div className='flex justify-between px-6 lg:px-20 items-center'>
            <div>
                <span className={`md:block text-2xl font-bold 
                    ${isActive ? "block" : "hidden"}`}>
                    Logo
                </span>
            </div>
            <div className={`hidden lg:block`}>
                <ul className='flex gap-10 items-center justify-center'>
                 {navigation.map((item, index) => (
                    <li key={index} className='relative group font-bold text-base rounded-2xl py-2 px-2 '>
                        <HashLink 
                            to={item.link}>
                               {item.name}
                               <span className="absolute bottom-0 left-0 h-0.5 bg-white w-0 group-hover:w-full transition-all duration-500">
                               </span>
                        </HashLink>
                    </li>
                 ))}   
                </ul>
            </div>
            <span 
                className={`lg:hidden rotate-90 font-bold cursor-pointer text-gray-500 
                    ${isActive ? "hidden" : "block"}`}
                    onClick={() => setIsActive(true)}>|||
            </span>
            <span 
                className={`lg:hidden font-bold cursor-pointer bg-zinc-500 px-2 rounded-full 
                    ${isActive ? "block" : "hidden"}`}
                    onClick={() => setIsActive(false)}>X
            </span>
        </div>
        {
            isActive && (
                <div className='items-center lg:hidden mt-4'>
                    <ul className='items-center py-4 flex flex-col  '>
                     {navigation.map((item, index) => (
                        <li key={index} className='font-bold hover:bg-zinc-500 w-full text-center py-8' 
                            onClick={() => setIsActive(false)}>
                            <HashLink to={item.link}>{item.name}</HashLink>
                        </li>
                     ))}   
                    </ul>
                </div>
            )
        }        
    </nav>
    </header>
  )
}