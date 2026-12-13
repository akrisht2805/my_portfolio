import React from 'react'
import { socials } from '../socials';

const Footer = () => {
    return (
        <footer className='border-t border-zinc-800'>
            <div className='max-w-6xl mx-auto px-5 md:px-8 py-12 flex flex-col md:flex-row md:items-end justify-between gap-8'>
                <div>
                    <p className='font-display text-2xl font-bold text-white'>Akrisht Yadav</p>
                    <p className='mt-2 max-w-md text-zinc-400'>Senior Software Engineer building event-driven Java / Spring Boot microservices.</p>
                </div>
                <ul className='flex gap-1'>
                    {socials.map(({ name, url, Icon }) =>
                        <li key={name}>
                            <a href={url} target='_blank' rel='noreferrer' aria-label={name} className='grid place-items-center h-11 w-11 rounded-lg text-zinc-400 transition-colors hover:text-white hover:bg-zinc-900'>
                                <Icon className='text-xl' aria-hidden='true' />
                            </a>
                        </li>
                    )}
                </ul>
            </div>
            <p className='max-w-6xl mx-auto px-5 md:px-8 pb-10 text-sm text-zinc-400'>© {new Date().getFullYear()} Akrisht Yadav</p>
        </footer>
    )
}

export default Footer;
