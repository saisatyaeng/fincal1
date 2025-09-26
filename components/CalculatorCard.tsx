import React from 'react';
import { Link } from 'react-router-dom';
import { CalculatorInfo } from '../types';

const CalculatorCard: React.FC<CalculatorInfo> = ({ path, title, description }) => {
    return (
        <Link to={path} className="block group p-6 bg-white dark:bg-gray-800 rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 border border-gray-200 dark:border-gray-700 hover:border-brand-primary dark:hover:border-brand-primary">
            <h2 className="text-xl font-bold text-brand-primary dark:text-brand-light mb-2 group-hover:text-blue-700 dark:group-hover:text-blue-400">{title}</h2>
            <p className="text-gray-600 dark:text-gray-400 mb-4">{description}</p>
            <div className="flex items-center text-brand-primary dark:text-blue-400 font-semibold group-hover:underline">
                Calculate Now
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-2 transition-transform duration-300 group-hover:translate-x-1" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
            </div>
        </Link>
    );
};

export default CalculatorCard;
