// Fix: Implementing the CreditCardsPage to display a list of credit cards.
import React from 'react';
import Seo from '../components/Seo';
import CreditCardCard from '../components/CreditCardCard';
import { MOCK_CREDIT_CARDS } from '../constants';
import ReactMarkdown from 'react-markdown';
import { creditCardGuide } from '../data/guides';

const CreditCardsPage: React.FC = () => {
    return (
        <>
            <Seo
                title="Best Credit Cards in India"
                description="Compare and find the best credit cards for cashback, rewards, travel, and more. Apply for your perfect card today."
            />
            <div className="container mx-auto py-8">
                <div className="text-center mb-12">
                    <h1 className="text-4xl font-extrabold text-brand-primary dark:text-brand-light mb-2">Find Your Perfect Credit Card</h1>
                    <p className="text-lg text-gray-600 dark:text-gray-300">Compare top credit cards and choose the one that fits your lifestyle.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {MOCK_CREDIT_CARDS.map(card => (
                        <CreditCardCard key={card.id} card={card} />
                    ))}
                </div>

                <div className="mt-16 bg-white dark:bg-gray-800 p-8 rounded-lg shadow-lg">
                    <h2 className="text-2xl font-bold text-center mb-6">A Beginner's Guide to Choosing a Credit Card</h2>
                    <div className="prose lg:prose-lg dark:prose-invert max-w-none mx-auto">
                        <ReactMarkdown>{creditCardGuide}</ReactMarkdown>
                    </div>
                </div>
                
                <div className="mt-16 p-6 bg-gray-100 dark:bg-gray-800 rounded-lg text-center text-sm text-gray-600 dark:text-gray-400">
                    <p><strong>Disclaimer:</strong> The information provided on this page is for informational purposes only. We may be compensated by credit card issuers when you click on links or apply for cards. Please review the terms and conditions on the issuer's website before applying.</p>
                </div>
            </div>
        </>
    );
};

export default CreditCardsPage;