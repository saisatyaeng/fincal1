// Fix: Implementing the ReadingProgressBar component.
import React, { useState, useEffect } from 'react';

const ReadingProgressBar: React.FC = () => {
    const [width, setWidth] = useState(0);

    const scrollListener = () => {
        const totalHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrollPosition = window.scrollY;
        const scrollPercentage = (scrollPosition / totalHeight) * 100;

        setWidth(scrollPercentage);
    };

    useEffect(() => {
        window.addEventListener('scroll', scrollListener);
        return () => window.removeEventListener('scroll', scrollListener);
    }, []);

    return (
        <div className="fixed top-0 left-0 z-50 w-full h-1.5 bg-gray-200 dark:bg-gray-700">
            <div
                className="h-full bg-brand-primary transition-all duration-100 ease-linear"
                style={{ width: `${width}%` }}
            ></div>
        </div>
    );
};

export default ReadingProgressBar;
