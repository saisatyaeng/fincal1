// Fix: Implementing the FeaturedAffiliateCard component to highlight partner products.
import React from 'react';
import Button from './ui/Button';

interface FeaturedAffiliateCardProps {
    productName: string;
    productDescription: string;
    imageUrl: string;
    affiliateLink: string;
    callToAction: string;
    brandColor?: string;
}

const FeaturedAffiliateCard: React.FC<FeaturedAffiliateCardProps> = ({
    productName,
    productDescription,
    imageUrl,
    affiliateLink,
    callToAction,
    brandColor = 'bg-brand-primary'
}) => {
    return (
        <div className={`relative rounded-lg shadow-xl overflow-hidden p-8 text-white ${brandColor}`}>
            <div className="grid md:grid-cols-2 gap-8 items-center">
                <div className="text-center md:text-left">
                    <h3 className="text-2xl font-bold mb-3">{productName}</h3>
                    <p className="mb-6">{productDescription}</p>
                    <a href={affiliateLink} target="_blank" rel="noopener noreferrer">
                         <Button variant="secondary">{callToAction}</Button>
                    </a>
                </div>
                 <div className="flex justify-center">
                    <img src={imageUrl} alt={productName} className="max-h-40 object-contain" />
                </div>
            </div>
        </div>
    );
};

export default FeaturedAffiliateCard;
