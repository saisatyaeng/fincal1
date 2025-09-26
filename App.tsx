
import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import { Theme, BlogPost as Article } from './types';
import { APP_ROUTES } from './constants';
import { blogPosts } from './data/blog';

import Header from './components/Header';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';

// Page Components
import HomePage from './pages/HomePage';
import HomeLoanCalculatorPage from './pages/HomeLoanCalculatorPage';
import PersonalLoanCalculatorPage from './pages/PersonalLoanCalculatorPage';
import SIPCalculatorPage from './pages/SIPCalculatorPage';
import FDCalculatorPage from './pages/FDCalculatorPage';
import MutualFundVsFDCalculatorPage from './pages/MutualFundVsFDCalculatorPage';
import IncomeTaxCalculatorPage from './pages/IncomeTaxCalculatorPage';
import PPFCalculatorPage from './pages/PPFCalculatorPage';
import CompoundInterestCalculatorPage from './pages/CompoundInterestCalculatorPage';
import LoanPrepaymentCalculatorPage from './pages/LoanPrepaymentCalculatorPage';
import CreditCardsPage from './pages/CreditCardsPage';
import BlogPage from './pages/BlogPage';
import BlogPostPage from './pages/BlogPostPage';
import FinancialNewsPage from './pages/FinancialNewsPage';
import AIAdvisorPage from './pages/AIAdvisorPage';


const App: React.FC = () => {
    const [theme, setTheme] = useState<Theme>(() => {
        const savedTheme = localStorage.getItem('theme') as Theme;
        const userPrefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
        return savedTheme || (userPrefersDark ? 'dark' : 'light');
    });

    const [articles, setArticles] = useState<Article[]>(blogPosts);

    useEffect(() => {
        if (theme === 'dark') {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
        localStorage.setItem('theme', theme);
    }, [theme]);

    const toggleTheme = () => {
        setTheme(prevTheme => (prevTheme === 'light' ? 'dark' : 'light'));
    };

    return (
        <HashRouter>
            <ScrollToTop />
            <div className="flex flex-col min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 dark:from-gray-900 dark:to-slate-900 text-brand-dark dark:text-brand-light font-sans">
                <Header theme={theme} toggleTheme={toggleTheme} />
                <main className="flex-grow container mx-auto px-4 py-8 md:py-12">
                    <Routes>
                        <Route path={APP_ROUTES.HOME} element={<HomePage theme={theme} />} />
                        <Route path={APP_ROUTES.HOME_LOAN} element={<HomeLoanCalculatorPage theme={theme} />} />
                        <Route path={APP_ROUTES.PERSONAL_LOAN} element={<PersonalLoanCalculatorPage theme={theme} />} />
                        <Route path={APP_ROUTES.SIP} element={<SIPCalculatorPage theme={theme} />} />
                        <Route path={APP_ROUTES.FD} element={<FDCalculatorPage theme={theme} />} />
                        <Route path={APP_ROUTES.MUTUAL_FUND_VS_FD} element={<MutualFundVsFDCalculatorPage theme={theme} />} />
                        <Route path={APP_ROUTES.INCOME_TAX} element={<IncomeTaxCalculatorPage />} />
                        <Route path={APP_ROUTES.PPF} element={<PPFCalculatorPage theme={theme} />} />
                        <Route path={APP_ROUTES.COMPOUND_INTEREST} element={<CompoundInterestCalculatorPage theme={theme} />} />
                        <Route path={APP_ROUTES.LOAN_PREPAYMENT} element={<LoanPrepaymentCalculatorPage theme={theme} />} />
                        <Route path={APP_ROUTES.CREDIT_CARDS} element={<CreditCardsPage />} />
                        {/* FIX: Removed the `setArticles` prop from `BlogPage` as the component does not accept it. */}
                        <Route path={APP_ROUTES.BLOG} element={<BlogPage articles={articles} />} />
                        <Route path="/blog/:slug" element={<BlogPostPage articles={articles} />} />
                        <Route path={APP_ROUTES.NEWS} element={<FinancialNewsPage />} />
                        <Route path={APP_ROUTES.AI_ADVISOR} element={<AIAdvisorPage />} />
                    </Routes>
                </main>
                <Footer />
            </div>
        </HashRouter>
    );
};

export default App;
