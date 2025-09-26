import React from 'react';
import { Link } from 'react-router-dom';
import { CALCULATORS } from '../constants';

interface RelatedCalculatorsProps {
    currentPath: string;
}

const RelatedCalculators: React.FC<RelatedCalculatorsProps> = ({ currentPath }) => {
    const related = CALCULATORS.filter(calc => calc.path !== currentPath).slice(0, 3);

    return (
        <div className="py-12 bg-gray-50 dark:bg-gray-900">
            <div className="container mx-auto px-4">
                <h2 className="text-2xl font-bold text-center mb-8">Explore Other Calculators</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
                    {related.map(calc => (
                        <Link key={calc.path} to={calc.path} className="block p-6 bg-white dark:bg-gray-800 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300">
                            <h3 className="text-lg font-semibold text-brand-primary dark:text-brand-light mb-2">{calc.title}</h3>
                            <p className="text-sm text-gray-600 dark:text-gray-400">{calc.description}</p>
                        </Link>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default RelatedCalculators;
