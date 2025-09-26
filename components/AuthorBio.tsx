import React from 'react';

interface AuthorBioProps {
    author: string;
    authorImage: string;
}

const AuthorBio: React.FC<AuthorBioProps> = ({ author, authorImage }) => {
    return (
        <div className="flex items-center space-x-4 mt-8 p-4 bg-gray-100 dark:bg-gray-800 rounded-lg">
            <img src={authorImage} alt={author} className="w-16 h-16 rounded-full" />
            <div>
                <p className="text-sm text-gray-500 dark:text-gray-400">Written by</p>
                <p className="text-lg font-bold text-gray-900 dark:text-white">{author}</p>
            </div>
        </div>
    );
};

export default AuthorBio;
