// Fix: Implementing the Seo component to manage document head tags for SEO using React hooks, without external dependencies.
import React, { useEffect } from 'react';
import { BlogPost } from '../types';

interface SeoProps {
    title: string;
    description: string;
    schema?: object;
    article?: BlogPost;
}

const Seo: React.FC<SeoProps> = ({ title, description, schema, article }) => {
    useEffect(() => {
        const siteName = "FinCalcs";
        const fullTitle = `${title} | ${siteName}`;
        document.title = fullTitle;

        // A helper to create/update meta tags to avoid boilerplate
        const updateMetaTag = (attribute: 'name' | 'property', key: string, value: string) => {
            const selector = `meta[${attribute}="${key}"]`;
            let element = document.querySelector<HTMLMetaElement>(selector);
            if (!element) {
                element = document.createElement('meta');
                element.setAttribute(attribute, key);
                document.head.appendChild(element);
            }
            element.setAttribute('content', value);
        };

        const imageUrl = article ? article.imageUrl : `https://fincalcs.example.com/default-og-image.png`;

        // Standard meta tags
        updateMetaTag('name', 'description', description);

        // Open Graph meta tags
        updateMetaTag('property', 'og:title', fullTitle);
        updateMetaTag('property', 'og:description', description);
        updateMetaTag('property', 'og:type', article ? 'article' : 'website');
        updateMetaTag('property', 'og:url', window.location.href);
        updateMetaTag('property', 'og:image', imageUrl);
        updateMetaTag('property', 'og:site_name', siteName);

        // Twitter card meta tags
        updateMetaTag('name', 'twitter:card', 'summary_large_image');
        updateMetaTag('name', 'twitter:title', fullTitle);
        updateMetaTag('name', 'twitter:description', description);
        updateMetaTag('name', 'twitter:image', imageUrl);

        // Article specific tags
        if (article) {
            updateMetaTag('property', 'article:published_time', new Date(article.date).toISOString());
            updateMetaTag('property', 'article:author', article.author);
        }

        // JSON-LD Schema script
        const schemaScriptId = 'app-schema';
        let schemaScript = document.getElementById(schemaScriptId);
        
        if (schema) {
            if (!schemaScript) {
                schemaScript = document.createElement('script');
                schemaScript.id = schemaScriptId;
                document.head.appendChild(schemaScript);
            }
            // Fix: Cast HTMLElement to HTMLScriptElement to set the 'type' property.
            (schemaScript as HTMLScriptElement).type = 'application/ld+json';
            schemaScript.innerHTML = JSON.stringify(schema);
        } else if (schemaScript) {
            // If no schema is provided on a page, remove the old one
            schemaScript.remove();
        }

    }, [title, description, schema, article]);

    // This component manages the document head and renders nothing to the DOM
    return null;
};

export default Seo;