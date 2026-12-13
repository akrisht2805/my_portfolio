import React, { useState } from 'react';
import { MdMenu, MdClose } from 'react-icons/md';

const tabs = [
    { tabName: "About", link: "#about" },
    { tabName: "Experience", link: "#experience" },
    { tabName: "Projects", link: "#projects" },
    { tabName: "Contact", link: "#contact" },
];

const NavBar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    return (
        <nav className='sticky top-0 z-50 h-16 border-b border-zinc-800/80 bg-black/80 backdrop-blur-md'>
            <div className='max-w-6xl mx-auto h-full px-5 md:px-8 flex items-center justify-between'>
                <a href='#home' className='font-display text-lg font-bold text-white tracking-tight'>
                    Akrisht Yadav<span className='text-blue-400'></span>
                </a>
                <button
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                    className='md:hidden text-white p-2 -mr-2'
                    aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
                    aria-expanded={isMenuOpen}
                    aria-controls='nav-links'
                >
                    {isMenuOpen ? <MdClose className='h-7 w-7' /> : <MdMenu className='h-7 w-7' />}
                </button>
                <ul
                    id='nav-links'
                    className={`${isMenuOpen ? 'flex' : 'hidden'} md:flex absolute md:static top-16 inset-x-0 flex-col md:flex-row gap-1 md:gap-2 border-b md:border-0 border-zinc-800 bg-black md:bg-transparent p-4 md:p-0`}
                >
                    {tabs.map((tab) => (
                        <li key={tab.link}>
                            <a
                                className='block rounded-md px-3 py-2 text-zinc-300 transition-colors hover:text-white hover:bg-zinc-900'
                                href={tab.link}
                                onClick={() => setIsMenuOpen(false)}
                            >
                                {tab.tabName}
                            </a>
                        </li>
                    ))}
                </ul>
            </div>
        </nav>
    );
};

export default NavBar;
