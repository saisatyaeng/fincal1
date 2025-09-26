// Fix: Implementing the TopOffersCard component to display financial product offers.
import React from 'react';
import Button from './ui/Button';

interface TopOffer {
    id: number;
    title: string;
    description: string;
    imageUrl: string;
    applyLink: string;
    category: string;
}

interface TopOffersCardProps {
    offer: TopOffer;
}

const TopOffersCard: React.FC<TopOffersCardProps> = ({ offer }) => {
    return (
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden border border-gray-200 dark:border-gray-700">
            <img src={offer.imageUrl} alt={offer.title} className="w-full h-32 object-cover" />
            <div className="p-4">
                <span className="text-xs font-semibold uppercase text-brand-primary dark:text-blue-400">{offer.category}</span>
                <h3 className="text-lg font-bold my-1">{offer.title}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-4 h-10">{offer.description}</p>
                 <a href={offer.applyLink} target="_blank" rel="noopener noreferrer">
                    <Button variant="secondary" className="w-full text-sm py-2">View Offer</Button>
                </a>
            </div>
        </div>
    );
};

export default TopOffersCard;
