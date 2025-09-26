import React from 'react';
import { Link } from 'react-router-dom';
import Button from './ui/Button';

interface CallToActionCardProps {
    title: string;
    description: string;
    link: string;
    buttonText: string;
}

const CallToActionCard: React.FC<CallToActionCardProps> = ({ title, description, link, buttonText }) => {
    return (
        <div className="bg-brand-primary text-white p-8 rounded-lg shadow-lg text-center my-12">
            <h3 className="text-2xl font-bold mb-3">{title}</h3>
            <p className="max-w-2xl mx-auto mb-6">{description}</p>
            <Link to={link}>
                <Button variant="secondary">{buttonText}</Button>
            </Link>
        </div>
    );
};

export default CallToActionCard;
