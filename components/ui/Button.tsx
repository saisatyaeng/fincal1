import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    children: React.ReactNode;
    variant?: 'primary' | 'secondary' | 'accent' | 'light';
    icon?: React.ReactNode;
}

const Button: React.FC<ButtonProps> = ({ children, variant = 'primary', icon, className, ...props }) => {
    const baseClasses = "px-6 py-2.5 font-semibold rounded-md transition-all duration-300 flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed shadow-sm hover:shadow-md";
    
    const variantClasses = {
        primary: "bg-brand-primary text-white hover:bg-blue-700 focus:ring-4 focus:ring-blue-300",
        secondary: "bg-brand-secondary text-brand-primary border border-brand-primary hover:bg-blue-200 focus:ring-4 focus:ring-blue-200",
        accent: "bg-brand-accent text-white hover:bg-green-600 focus:ring-4 focus:ring-green-300",
        light: "bg-white text-brand-dark hover:bg-gray-100 focus:ring-4 focus:ring-gray-200 dark:bg-gray-100 dark:text-brand-dark dark:hover:bg-gray-200",
    };

    return (
        <button className={`${baseClasses} ${variantClasses[variant]} ${className || ''}`} {...props}>
            {icon && <span>{icon}</span>}
            <span>{children}</span>
        </button>
    );
};

export default Button;