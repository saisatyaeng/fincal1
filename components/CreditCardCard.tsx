import React from 'react';
import { CreditCard } from '../types';
import Button from './ui/Button';

interface CreditCardCardProps {
    card: CreditCard;
}

const CreditCardCard: React.FC<CreditCardCardProps> = ({ card }) => {
    return (
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden flex flex-col h-full border border-gray-200 dark:border-gray-700">
            <div className="p-4 bg-gray-50 dark:bg-gray-700/50 flex justify-center items-center">
                <img src={card.imageUrl} alt={card.name} className="h-24 object-contain" />
            </div>
            <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-lg font-bold text-brand-primary dark:text-brand-light">{card.name}</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">{card.issuer}</p>
                
                <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-300 mb-6 flex-grow">
                    {card.features.map((feature, index) => (
                        <li key={index} className="flex items-start">
                            <svg className="w-4 h-4 mr-2 mt-0.5 text-green-500 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"></path></svg>
                            <span>{feature}</span>
                        </li>
                    ))}
                </ul>

                <div className="grid grid-cols-2 gap-4 text-center text-sm border-t border-b dark:border-gray-700 py-3 my-4">
                    <div>
                        <p className="text-gray-500 dark:text-gray-400">Annual Fee</p>
                        <p className="font-semibold">{card.annualFee}</p>
                    </div>
                    <div>
                        <p className="text-gray-500 dark:text-gray-400">Reward Type</p>
                        <p className="font-semibold">{card.rewardRate}</p>
                    </div>
                </div>

                <a href={card.applyLink} target="_blank" rel="noopener noreferrer" className="mt-auto">
                    <Button variant="primary" className="w-full">Apply Now</Button>
                </a>
            </div>
        </div>
    );
};

export default CreditCardCard;
