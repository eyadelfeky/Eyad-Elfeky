'use client'
import React , { use, useState } from 'react'
import Image from 'next/image'
import logo from '@/public/Logo.png'
import Link from 'next/link'
import Navlink from './Navlink'


const Navlinks = [
    {   
        title:"About",
        path:"#about"
    },
    {
        title:"Projects",
        path:"#projects"
    },
    {
        title:"Contact",
        path:"#contact"
    }
]

const Navbar = () => {
    const [ navOpen , setNavOpen ] = useState(false);
  return (
    <nav>
        <div className='flex flex-wrap items-center justify-between mx-auto p-6'>
            <Link href={"/"}>
                <Image className='bg-neutral-950 rounded-2xl p-1 ' src={logo} width={50} height={50} alt="Logo"/>
            </Link>
            <div className='menu-mobile block sm:hidden'>
                {navOpen?
                    <div>
                       
                    </div>:
                    <>
                    <div className='fixed-top -top-[8rem] z-7' />
                    <div className='fixed-top -top-[6rem] z-6' />
                    <div className='fixed-top -top-[4rem] z-5' />
                    </>}
            </div>
            <div className="menu  hidden sm:block">
                <ul className='flex flex-row space-x-8'>
                    {Navlinks.map((obj,i) => <li>
                        <Navlink href={obj.path}  key={i} title={obj.title}/>
                    </li>
                        )}
                </ul>
            </div>
        </div>
    </nav>
  )
}

export default Navbar