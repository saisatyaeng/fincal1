import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { APP_ROUTES, CALCULATORS } from '../constants';
import ThemeToggle from './ThemeToggle';
import { Theme } from '../types';

interface HeaderProps {
    theme: Theme;
    toggleTheme: () => void;
}

const Header: React.FC<HeaderProps> = ({ theme, toggleTheme }) => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isCalculatorsOpen, setIsCalculatorsOpen] = useState(false);

    const navLinkClasses = "block py-2 pr-4 pl-3 text-gray-700 rounded hover:bg-gray-100 md:hover:bg-transparent md:border-0 md:hover:text-brand-primary md:p-0 dark:text-gray-400 md:dark:hover:text-white dark:hover:bg-gray-700 dark:hover:text-white md:dark:hover:bg-transparent";
    const activeNavLinkClasses = "text-white bg-brand-primary md:bg-transparent md:text-brand-primary dark:md:text-white";

    return (
        <header className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm sticky top-0 z-40 w-full border-b border-gray-200 dark:border-gray-700">
            <nav className="container mx-auto px-4 lg:px-6 py-2.5">
                <div className="flex flex-wrap justify-between items-center">
                    <Link to={APP_ROUTES.HOME} className="flex items-center">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 mr-3 text-brand-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M12 8h.01M15 8h.01M15 14h.01M18 14h.01M18 11h.01M18 8h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <span className="self-center text-xl font-semibold whitespace-nowrap dark:text-white">FinCalcs</span>
                    </Link>
                    <div className="flex items-center md:order-2">
                        <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
                        <button
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                            type="button"
                            className="inline-flex items-center p-2 ml-1 text-sm text-gray-500 rounded-lg md:hidden hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-200 dark:text-gray-400 dark:hover:bg-gray-700 dark:focus:ring-gray-600"
                            aria-controls="mobile-menu-2"
                            aria-expanded={isMenuOpen}
                        >
                            <span className="sr-only">Open main menu</span>
                            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path fillRule="evenodd" d="M3 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 10a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 15a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd"></path></svg>
                        </button>
                    </div>
                    <div className={`${isMenuOpen ? 'block' : 'hidden'} justify-between items-center w-full md:flex md:w-auto md:order-1`} id="mobile-menu-2">
                        <ul className="flex flex-col mt-4 font-medium md:flex-row md:space-x-8 md:mt-0">
                            <li><NavLink to={APP_ROUTES.HOME} className={({ isActive }) => `${navLinkClasses} ${isActive ? activeNavLinkClasses : ''}`} onClick={() => setIsMenuOpen(false)}>Home</NavLink></li>
                            <li className="relative">
                                <button onClick={() => setIsCalculatorsOpen(!isCalculatorsOpen)} className={`${navLinkClasses} flex items-center justify-between w-full`}>
                                    Calculators
                                    <svg className={`w-4 h-4 ml-1 transition-transform ${isCalculatorsOpen ? 'rotate-180' : ''}`} fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd"></path></svg>
                                </button>
                                {isCalculatorsOpen && (
                                    <div className="md:absolute md:top-full mt-2 md:mt-0 py-2 w-56 rounded-md shadow-lg bg-white dark:bg-gray-800 ring-1 ring-black ring-opacity-5">
                                        {CALCULATORS.map(calc => (
                                            <Link key={calc.path} to={calc.path} onClick={() => { setIsCalculatorsOpen(false); setIsMenuOpen(false); }} className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 dark:text-gray-200 dark:hover:bg-gray-700">{calc.title}</Link>
                                        ))}
                                    </div>
                                )}
                            </li>
                            <li><NavLink to={APP_ROUTES.CREDIT_CARDS} className={({ isActive }) => `${navLinkClasses} ${isActive ? activeNavLinkClasses : ''}`} onClick={() => setIsMenuOpen(false)}>Credit Cards</NavLink></li>
                            <li><NavLink to={APP_ROUTES.BLOG} className={({ isActive }) => `${navLinkClasses} ${isActive ? activeNavLinkClasses : ''}`} onClick={() => setIsMenuOpen(false)}>Blog</NavLink></li>
                            <li><NavLink to={APP_ROUTES.NEWS} className={({ isActive }) => `${navLinkClasses} ${isActive ? activeNavLinkClasses : ''}`} onClick={() => setIsMenuOpen(false)}>News</NavLink></li>
                             <li><NavLink to={APP_ROUTES.AI_ADVISOR} className={({ isActive }) => `${navLinkClasses} ${isActive ? activeNavLinkClasses : ''}`} onClick={() => setIsMenuOpen(false)}>AI Advisor</NavLink></li>
                        </ul>
                    </div>
                </div>
            </nav>
        </header>
    );
};

export default Header;
