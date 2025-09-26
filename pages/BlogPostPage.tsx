import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import { BlogPost } from '../types';
import Seo from '../components/Seo';
import { APP_ROUTES } from '../constants';
import { calculateReadingTime } from '../utils/readingTime';
import ReadingProgressBar from '../components/ReadingProgressBar';
import AuthorBio from '../components/AuthorBio';
import SocialShare from '../components/SocialShare';


interface BlogPostPageProps {
    articles: BlogPost[];
}

const BlogPostPage: React.FC<BlogPostPageProps> = ({ articles }) => {
    const { slug } = useParams<{ slug: string }>();
    const [article, setArticle] = useState<BlogPost | undefined>(undefined);
    const [readingTime, setReadingTime] = useState(0);

    useEffect(() => {
        const foundArticle = articles.find(a => a.slug === slug);
        setArticle(foundArticle);
        if (foundArticle) {
            setReadingTime(calculateReadingTime(foundArticle.content));
        }
    }, [slug, articles]);

    if (!article) {
        return (
            <div className="text-center py-20">
                <h1 className="text-3xl font-bold mb-4">Article Not Found</h1>
                <p className="text-gray-600 dark:text-gray-400 mb-8">
                    Sorry, we couldn't find the article you're looking for.
                </p>
                <Link to={APP_ROUTES.BLOG} className="text-brand-primary hover:underline">
                    &larr; Back to Blog
                </Link>
            </div>
        );
    }
    
    const pageUrl = window.location.href;

    return (
        <>
            <Seo
                title={article.title}
                description={article.summary}
                article={article} // Pass the full article for rich SEO
            />
            <ReadingProgressBar />
            <div className="max-w-3xl mx-auto">
                <article>
                    <header className="mb-8">
                         <Link to={APP_ROUTES.BLOG} className="text-brand-primary hover:underline text-sm mb-4 inline-block">
                            &larr; Back to All Articles
                        </Link>
                        <h1 className="text-4xl md:text-5xl font-extrabold text-brand-dark dark:text-white mb-4 leading-tight">
                            {article.title}
                        </h1>
                        <p className="text-xl text-gray-500 dark:text-gray-400 mt-4">{article.summary}</p>
                        <div className="flex items-center space-x-4 text-sm text-gray-500 dark:text-gray-400 mt-6">
                           <div className="flex items-center space-x-2">
                                <img src={article.authorImage} alt={article.author} className="w-10 h-10 rounded-full" />
                                <span>{article.author}</span>
                           </div>
                           <span>&middot;</span>
                           <span>{article.date}</span>
                           <span>&middot;</span>
                           <span>{readingTime} min read</span>
                        </div>
                    </header>
                    
                    <div className="my-8">
                        <img src={article.imageUrl} alt={article.title} className="w-full h-auto max-h-[500px] object-cover rounded-xl shadow-lg"/>
                    </div>

                    <div className="prose lg:prose-xl dark:prose-invert max-w-none mx-auto">
                        <ReactMarkdown>{article.content}</ReactMarkdown>
                    </div>

                    <hr className="my-12 border-gray-200 dark:border-gray-700" />
                    
                    <div className="flex flex-col items-center space-y-8">
                        <SocialShare url={pageUrl} title={article.title} />
                        <AuthorBio author={article.author} authorImage={article.authorImage} />
                    </div>

                </article>
            </div>
        </>
    );
};

export default BlogPostPage;