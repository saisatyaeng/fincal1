
import React from 'react';

const Footer: React.FC = () => {
    return (
        <footer className="bg-brand-dark text-brand-light">
            <div className="container mx-auto px-4 py-6 text-center">
                <p>&copy; {new Date().getFullYear()} FinCalcs. All rights reserved.</p>
                <p className="text-sm text-gray-400 mt-2">
                    Disclaimer: The calculations are for illustrative purposes only. Please consult a financial advisor for professional advice.
                </p>
            </div>
        </footer>
    );
};

export default Footer;
