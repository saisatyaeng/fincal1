import React from 'react';
import { Link } from 'react-router-dom';
import { BlogPost } from '../types';

interface BlogCardProps {
    article: BlogPost;
    featured?: boolean;
}

const BlogCard: React.FC<BlogCardProps> = ({ article, featured = false }) => {
    const gradients = [
        'from-blue-50 via-sky-50 to-cyan-50',
        'from-emerald-50 via-teal-50 to-cyan-50',
        'from-amber-50 via-orange-50 to-red-50',
        'from-purple-50 via-fuchsia-50 to-rose-50',
    ];

    const darkGradients = [
         'dark:from-gray-800 dark:via-blue-900/50 dark:to-gray-800',
         'dark:from-gray-800 dark:via-emerald-900/50 dark:to-gray-800',
         'dark:from-gray-800 dark:via-amber-900/50 dark:to-gray-800',
         'dark:from-gray-800 dark:via-purple-900/50 dark:to-gray-800',
    ]

    const gradientIndex = article.id % gradients.length;
    const gradientClasses = `${gradients[gradientIndex]} ${darkGradients[gradientIndex]}`;
    
    if (featured) {
        return (
             <Link to={`/blog/${article.slug}`} className="block group w-full">
                <div className={`relative rounded-xl p-8 overflow-hidden bg-gradient-to-br ${gradientClasses} transition-all duration-300 hover:shadow-2xl hover:scale-[1.02] border border-gray-200 dark:border-gray-700`}>
                    <div className="grid md:grid-cols-2 gap-8 items-center">
                         <div className="relative h-64 w-full rounded-lg overflow-hidden">
                             <img src={article.imageUrl} alt={article.title} className="absolute inset-0 w-full h-full object-cover" />
                         </div>
                        <div>
                            <h2 className="text-3xl font-extrabold text-brand-dark dark:text-white mb-4 group-hover:text-brand-primary transition-colors">
                                {article.title}
                            </h2>
                            <p className="text-gray-600 dark:text-gray-300 mb-6">{article.summary}</p>
                            <div className="flex items-center text-brand-primary dark:text-blue-300 font-bold">
                                Read More
                                <span className="ml-2 transition-transform duration-300 group-hover:translate-x-1">&rarr;</span>
                            </div>
                        </div>
                    </div>
                </div>
            </Link>
        )
    }

    return (
        <Link to={`/blog/${article.slug}`} className="block group h-full">
            <div className={`flex flex-col rounded-xl overflow-hidden h-full bg-gradient-to-br ${gradientClasses} transition-all duration-300 hover:shadow-xl hover:-translate-y-1 border border-gray-200 dark:border-gray-700`}>
                <div className="p-6 flex flex-col flex-grow">
                    <h3 className="text-xl font-bold text-brand-dark dark:text-white mb-3 group-hover:text-brand-primary transition-colors flex-grow">
                        {article.title}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-4 text-sm line-clamp-2">{article.summary}</p>
                    <div className="flex items-center text-brand-primary dark:text-blue-300 font-semibold text-sm mt-auto pt-2">
                        Read Article
                         <span className="ml-2 transition-transform duration-300 group-hover:translate-x-1">&rarr;</span>
                    </div>
                </div>
            </div>
        </Link>
    );
};

export default BlogCard;