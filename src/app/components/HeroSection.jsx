import React from 'react'
import Image from 'next/image'
import ace from '@/public/Eyad_Ace_rot.png'
import reactLogo from '@/public/reactlogo.png'
import tailwindLogo from '@/public/tailwindlogo.png'
import nextLogo from '@/public/next.svg'

const HeroSection = () => {
  return (
    <section>
        <div className='grid grid-cols-1 gap-x-20 sm:grid-cols-12'>
            <div className='col-span-7 place-self-center selection:bg-[#6e0000] selection:text-gray-400 text-center sm:text-left'>
                <h1 className='text-white text-4xl sm:text-4xl lg:text-6xl   font-bold mb-6'>Hi, I am Eyad </h1>
                <p className='text-gray-500 text-lg lg:text-xl'>
                   A junior web developer, I can build websites using react, next js and tailwind css. contact me only if you want creative ideas for your next website.
                </p>
                <div className='col-span-12 mt-5 flex  flex-col w-full justify-around sm:flex-row'>
                    <div className='link-container'>
                        <a className='absolute transform -translate-x-1/2 -translate-y-1/2 top-1/2 left-1/2' href="https://react.dev/" target='_blank'>
                            <Image src={reactLogo} alt='React' />
                        </a>
                    </div>
                    <div className='link-container'>
                        <a className='absolute transform -translate-x-1/2 -translate-y-1/2 top-1/2 left-1/2' href="https://nextjs.org/" target='_blank'>
                            <Image src={nextLogo} alt='next' />
                        </a>
                    </div>
                    <div className='link-container'>
                        <a className='absolute transform -translate-x-1/2 -translate-y-1/2 top-1/2 left-1/2' href="https://tailwindcss.com/" target='_blank'>
                            <Image src={tailwindLogo} alt="tailwind"/>  
                        </a>
                    </div>
                </div>
            </div>
            
            <div className='col-span-7 sm:col-span-5 mt-5 place-self-center hidden md:block'>
                <div className='rounded-full w-[250px] h-[250px] lg:w-[300px] lg:h-[300px] relative bg-neutral-900'>
                    <Image  className="absolute transform -translate-x-1/2 -translate-y-1/2 top-1/2 left-1/2" src={ace}  width={200} height={200} alt='ace logo' />
                </div>
            </div>
        </div>
    </section>
  )
}

export default HeroSection