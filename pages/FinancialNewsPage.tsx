import React, { useState, useEffect } from 'react';
import Seo from '../components/Seo';
import { NewsArticle } from '../types';
import { getLatestFinancialNews } from '../services/geminiService';

// This component will be used when loading or if there's an error.
const NewsCardSkeleton: React.FC = () => (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden animate-pulse">
        <div className="w-full h-40 bg-gray-300 dark:bg-gray-700"></div>
        <div className="p-4">
            <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded w-3/4 mb-2"></div>
            <div className="h-3 bg-gray-300 dark:bg-gray-700 rounded w-1/2 mb-4"></div>
            <div className="h-3 bg-gray-300 dark:bg-gray-700 rounded mb-1"></div>
            <div className="h-3 bg-gray-300 dark:bg-gray-700 rounded mb-1"></div>
            <div className="h-3 bg-gray-300 dark:bg-gray-700 rounded w-5/6"></div>
        </div>
    </div>
);

const NewsCard: React.FC<{ article: NewsArticle }> = ({ article }) => (
    <a href={article.url} target="_blank" rel="noopener noreferrer" className="block group bg-white dark:bg-gray-800 rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden">
        <img src={article.imageUrl || 'https://images.unsplash.com/photo-1600577916048-823c91488dba?q=80&w=800&auto=format&fit=crop'} alt={article.title} className="w-full h-40 object-cover" />
        <div className="p-4">
            <p className="text-xs text-gray-500 dark:text-gray-400">{article.source} &middot; {new Date(article.publishedAt).toLocaleDateString()}</p>
            <h3 className="font-bold my-1 group-hover:text-brand-primary dark:group-hover:text-blue-400">{article.title}</h3>
            <p className="text-sm text-gray-600 dark:text-gray-300 line-clamp-3">{article.summary}</p>
        </div>
    </a>
);


const FinancialNewsPage: React.FC = () => {
    const [articles, setArticles] = useState<NewsArticle[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchNews = async () => {
            setIsLoading(true);
            setError(null);
            try {
                const newsItems = await getLatestFinancialNews();
                setArticles(newsItems);
            } catch (err) {
                setError("Failed to fetch financial news. This feature may require a valid API key. Please check the console for details.");
                console.error(err);
            } finally {
                setIsLoading(false);
            }
        };

        fetchNews();
    }, []);
    
    return (
        <>
            <Seo
                title="Financial News"
                description="Stay updated with the latest financial news from India and around the world. Get insights on markets, economy, and personal finance."
            />
            <div className="container mx-auto py-8">
                <div className="text-center mb-12">
                    <h1 className="text-4xl font-extrabold text-brand-primary dark:text-brand-light mb-2">Latest Financial News</h1>
                    <p className="text-lg text-gray-600 dark:text-gray-300">Your daily brief on what's moving the markets.</p>
                </div>

                {error && (
                    <div className="text-center text-red-500 bg-red-100 dark:bg-red-900/50 p-4 rounded-lg">
                        <p>{error}</p>
                    </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {isLoading
                        ? Array.from({ length: 6 }).map((_, index) => <NewsCardSkeleton key={index} />)
                        : articles.map(article => <NewsCard key={article.id} article={article} />)
                    }
                </div>
            </div>
        </>
    );
};

export default FinancialNewsPage;
