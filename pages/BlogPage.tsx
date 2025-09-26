import React from 'react';
import Seo from '../components/Seo';
import BlogCard from '../components/BlogCard';
import { BlogPost } from '../types';

interface BlogPageProps {
    articles: BlogPost[];
}

const BlogPage: React.FC<BlogPageProps> = ({ articles }) => {
    const featuredArticle = articles[0];
    const otherArticles = articles.slice(1);

    return (
        <>
            <Seo
                title="Financial Blog"
                description="Read our latest articles on personal finance, investments, loans, and credit cards to stay informed and make smarter financial decisions."
            />
            <div className="container mx-auto py-8">
                <div className="text-center mb-12">
                    <h1 className="text-4xl font-extrabold text-brand-primary dark:text-brand-light mb-2">FinCalcs Blog</h1>
                    <p className="text-lg text-gray-600 dark:text-gray-300">Insights and advice to help you master your finances.</p>
                </div>

                {featuredArticle && (
                    <div className="mb-16">
                         <h2 className="text-2xl font-bold text-center mb-8">Featured Article</h2>
                        <BlogCard article={featuredArticle} featured />
                    </div>
                )}
                
                <h2 className="text-2xl font-bold text-center mb-8">Latest Articles</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {otherArticles.map(article => (
                        <BlogCard key={article.id} article={article} />
                    ))}
                </div>
            </div>
        </>
    );
};

export default BlogPage;