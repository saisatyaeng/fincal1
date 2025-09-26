import React, { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import Seo from '../components/Seo';
import CalculatorCard from '../components/CalculatorCard';
import CallToActionCard from '../components/CallToActionCard';
import { CALCULATORS, APP_ROUTES } from '../constants';
import { financialGuides } from '../data/guides';
import { Theme, HealthCheckResult } from '../types';
import HealthScoreGauge from '../components/HealthScoreGauge';
import Button from '../components/ui/Button';
import FeaturedAffiliateCard from '../components/FeaturedAffiliateCard';

interface PageProps {
    theme: Theme;
}

const HomePage: React.FC<PageProps> = ({ theme }) => {
    const calculatorsRef = useRef<HTMLDivElement>(null);
    
    // State for Health Check
    const [income, setIncome] = useState('');
    const [savings, setSavings] = useState('');
    const [housing, setHousing] = useState('');
    const [essentials, setEssentials] = useState('');
    const [healthResult, setHealthResult] = useState<HealthCheckResult | null>(null);

    const handleHealthCheck = () => {
        const nIncome = Number(income) || 0;
        const nSavings = Number(savings) || 0;
        const nHousing = Number(housing) || 0;
        const nEssentials = Number(essentials) || 0;

        if (nIncome <= 0) {
            return;
        }

        const totalExpenses = nSavings + nHousing + nEssentials;
        const discretionary = nIncome - totalExpenses;

        const savingsRate = (nSavings / nIncome) * 100;
        const housingRate = (nHousing / nIncome) * 100;

        let score = 0;
        let feedback = '';
        const recommendations = [];

        if (savingsRate >= 20) score += 50;
        else if (savingsRate >= 10) score += 30;
        else score += 10;

        if (housingRate <= 30) score += 30;
        else if (housingRate <= 40) score += 15;

        if (discretionary > 0) score += 20;
        else score -= 10;
        
        score = Math.max(0, Math.min(100, score));

        if (score >= 70) feedback = "Excellent! You're managing your finances very well.";
        else if (score >= 40) feedback = "Good job! You have a solid foundation, with room for improvement.";
        else feedback = "Needs Improvement. Let's look at some ways to boost your financial health.";
        
        if(savingsRate < 20) recommendations.push({ text: "Your savings rate is below the ideal 20%. Use the SIP Calculator to see how small, regular investments can grow.", link: APP_ROUTES.SIP });
        if(housingRate > 30) recommendations.push({ text: "Your housing expense is a bit high. See if you can lower your EMI with our Home Loan Calculator.", link: APP_ROUTES.HOME_LOAN });
        if(nSavings > 0 && nIncome > 0) recommendations.push({ text: "You're saving consistently! Compare where to invest it with our Mutual Fund vs. FD Calculator.", link: APP_ROUTES.MUTUAL_FUND_VS_FD });
        if(discretionary > 0) recommendations.push({ text: "Explore reward-based Credit Cards to get cashback on your essential spending.", link: APP_ROUTES.CREDIT_CARDS });

        setHealthResult({
            score,
            feedback,
            recommendations,
            savingsAmount: nSavings,
            housingAmount: nHousing,
            essentialsAmount: nEssentials,
            discretionaryAmount: discretionary > 0 ? discretionary : 0,
        });
    };


    const scrollToCalculators = () => {
        calculatorsRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <div className="space-y-16 md:space-y-24">
            <Seo
                title="Free Financial Calculators & Tools for India"
                description="Your one-stop destination for free, easy-to-use financial calculators for home loans, SIPs, taxes, and more. Make informed financial decisions with FinCalcs."
            />

            {/* Hero Section */}
            <section className="relative text-center py-16 md:py-24 px-4 overflow-hidden bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-800 dark:to-slate-900 rounded-xl">
                 <div className="relative z-10">
                    <h1 className="text-4xl md:text-6xl font-extrabold text-brand-dark dark:text-white mb-4 leading-tight">
                        Financial Clarity, Simplified.
                    </h1>
                    <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto mb-8">
                        Empower your financial journey with our suite of easy-to-use calculators. From loan EMIs to investment returns, get the numbers you need to plan your future.
                    </p>
                    <Button onClick={scrollToCalculators} variant="light">
                        Explore Calculators
                    </Button>
                </div>
            </section>
            
            {/* Financial Health Check Section */}
            <section>
                 <h2 className="text-3xl font-bold text-center mb-2">Check Your Financial Health</h2>
                 <p className="text-center text-gray-500 dark:text-gray-400 mb-8">Get a quick, private snapshot of your financial well-being in under 30 seconds.</p>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
                    <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg border dark:border-gray-700">
                        <div className="space-y-4">
                            <div>
                                <label className="text-sm font-medium">Monthly Income (After Tax)</label>
                                <input type="number" value={income} onChange={e => setIncome(e.target.value)} placeholder="e.g., 75000" className="w-full mt-1 p-2 rounded bg-gray-100 dark:bg-gray-700 border-gray-300 dark:border-gray-600"/>
                            </div>
                            <div>
                                <label className="text-sm font-medium">Monthly Savings & Investments</label>
                                <input type="number" value={savings} onChange={e => setSavings(e.target.value)} placeholder="e.g., 15000" className="w-full mt-1 p-2 rounded bg-gray-100 dark:bg-gray-700 border-gray-300 dark:border-gray-600"/>
                            </div>
                             <div>
                                <label className="text-sm font-medium">Monthly Rent or Home Loan EMI</label>
                                <input type="number" value={housing} onChange={e => setHousing(e.target.value)} placeholder="e.g., 20000" className="w-full mt-1 p-2 rounded bg-gray-100 dark:bg-gray-700 border-gray-300 dark:border-gray-600"/>
                            </div>
                             <div>
                                <label className="text-sm font-medium">Other Monthly Essentials (Food, Bills)</label>
                                <input type="number" value={essentials} onChange={e => setEssentials(e.target.value)} placeholder="e.g., 18000" className="w-full mt-1 p-2 rounded bg-gray-100 dark:bg-gray-700 border-gray-300 dark:border-gray-600"/>
                            </div>
                            <Button onClick={handleHealthCheck} className="w-full">Check My Score</Button>
                        </div>
                    </div>
                    <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg border dark:border-gray-700 min-h-[300px] flex flex-col justify-center">
                        {healthResult ? (
                            <div>
                                <div className="flex flex-col items-center text-center">
                                    <HealthScoreGauge score={healthResult.score} />
                                    <p className="font-bold text-xl mt-2">{healthResult.feedback}</p>
                                </div>
                                <div className="mt-6">
                                     <h4 className="font-bold text-center mb-3">Personalized Recommendations</h4>
                                     <ul className="space-y-2 text-sm">
                                         {healthResult.recommendations.map((rec, i) => (
                                             <li key={i} className="flex items-start">
                                                 <span className="text-green-500 mr-2 mt-1">&#10004;</span>
                                                 <Link to={rec.link} className="hover:underline">{rec.text}</Link>
                                             </li>
                                         ))}
                                     </ul>
                                </div>
                            </div>
                        ) : (
                             <div className="text-center text-gray-500 dark:text-gray-400">
                                <svg xmlns="http://www.w3.org/2000/svg" className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                                <p className="mt-2 font-semibold">Your personalized dashboard will appear here.</p>
                                <p className="text-sm">All data is processed in your browser and is not saved.</p>
                            </div>
                        )}
                    </div>
                </div>
            </section>

            <section ref={calculatorsRef}>
                <h2 className="text-3xl font-bold text-center mb-8">Our Suite of Financial Tools</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {CALCULATORS.map(calculator => (
                        <CalculatorCard key={calculator.path} {...calculator} />
                    ))}
                </div>
            </section>
            
             <section>
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
                    <CallToActionCard 
                        title="Meet Your AI Financial Advisor"
                        description="Have a financial question? Get instant, easy-to-understand answers from our AI-powered advisor. Try it now—it's free!"
                        link={APP_ROUTES.AI_ADVISOR}
                        buttonText="Ask an Expert"
                    />
                     <FeaturedAffiliateCard
                        productName="Bajaj Insta EMI Card"
                        productDescription="Get a pre-approved limit of up to ₹2 Lakhs. Shop on No Cost EMIs and get instant approval."
                        imageUrl="https://via.placeholder.com/300x200.png?text=EMI+Card"
                        affiliateLink="#"
                        callToAction="Apply Now"
                    />
                 </div>
             </section>

            <section>
                <h2 className="text-3xl font-bold text-center mb-8">Learn with Our Guides</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {financialGuides.map(guide => (
                         <Link to={`/blog/${guide.slug}`} key={guide.id} className="block group p-6 bg-white dark:bg-gray-800 rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 border border-gray-200 dark:border-gray-700">
                             <span className="text-sm font-semibold uppercase text-brand-primary dark:text-blue-400">{guide.category}</span>
                             <h3 className="text-lg font-bold mt-2 mb-2 group-hover:underline">{guide.title}</h3>
                             <p className="text-sm text-gray-600 dark:text-gray-400">{guide.summary}</p>
                         </Link>
                    ))}
                </div>
                 <div className="text-center mt-8">
                    <Link to={APP_ROUTES.BLOG} className="text-brand-primary font-semibold hover:underline">
                        Explore All Articles &rarr;
                    </Link>
                </div>
            </section>

        </div>
    );
};

export default HomePage;