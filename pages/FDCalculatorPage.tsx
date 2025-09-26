
import React, { useState, useRef } from 'react';
import SliderInput from '../components/ui/SliderInput';
import Button from '../components/ui/Button';
import Seo from '../components/Seo';
import Faq from '../components/Faq';
import { FD_FAQS, APP_ROUTES } from '../constants';
import RelatedCalculators from '../components/RelatedCalculators';
import DonutChart from '../components/DonutChart';
import { Theme } from '../types';

interface PageProps {
    theme: Theme;
}

const FDCalculatorPage: React.FC<PageProps> = ({ theme }) => {
    const [principal, setPrincipal] = useState(100000);
    const [interestRate, setInterestRate] = useState(7.0);
    const [tenure, setTenure] = useState(5);
    const [tenureUnit, setTenureUnit] = useState<'years' | 'months'>('years');
    
    const [results, setResults] = useState<{
        investedAmount: number;
        interestEarned: number;
        maturityValue: number;
    } | null>(null);
    const resultsRef = useRef<HTMLDivElement>(null);

    const tenureInYears = tenureUnit === 'months' ? tenure / 12 : tenure;

    const handleTenureUnitChange = (newUnit: 'years' | 'months') => {
        if (newUnit === tenureUnit) return;

        if (newUnit === 'months') {
            setTenure(Math.round(tenure * 12));
        } else {
            setTenure(Math.round(tenure / 12));
        }
        setTenureUnit(newUnit);
    };

    const calculateFD = () => {
        const P = principal;
        const r = interestRate / 100; // yearly rate
        const n = 4; // compounded quarterly
        const t = tenureInYears;

        const maturityValue = P * Math.pow(1 + r / n, n * t);
        const interestEarned = maturityValue - P;
        
        setResults({
            investedAmount: P,
            interestEarned,
            maturityValue,
        });
        
         setTimeout(() => {
            resultsRef.current?.scrollIntoView({ behavior: 'smooth' });
        }, 100);
    };
    
    const formatCurrency = (value: number) => {
         return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', minimumFractionDigits: 0 }).format(value);
    };
    
    const currentTenureConfig = tenureUnit === 'years'
        ? { min: 1, max: 20, step: 1, unit: ' Yrs' }
        : { min: 12, max: 240, step: 1, unit: ' Mths' };

    return (
        <div className="space-y-12">
            <Seo
                title="Fixed Deposit (FD) Calculator"
                description="Calculate the maturity amount and interest earned on your Fixed Deposit (FD) investments in India. Plan your savings with our easy FD calculator."
                 schema={{
                    "@context": "https://schema.org",
                    "@type": "FAQPage",
                    "mainEntity": FD_FAQS.map(faq => ({
                        "@type": "Question",
                        "name": faq.question,
                        "acceptedAnswer": {
                            "@type": "Answer",
                            "text": faq.answer
                        }
                    }))
                }}
            />
            <div className="text-center">
                <h1 className="text-3xl font-bold text-brand-primary dark:text-brand-light">Fixed Deposit Calculator</h1>
                <p className="mt-2 text-gray-600 dark:text-gray-400">Calculate maturity amount and interest earned on your FD.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-1 bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg self-start">
                    <h2 className="text-2xl font-bold mb-6 text-center">Investment Details</h2>
                    <div className="space-y-6">
                        <SliderInput label="Total Investment" id="principal" min={1000} max={10000000} step={1000} value={principal} unit=" ₹" onValueChange={setPrincipal} />
                        <SliderInput label="Interest Rate (p.a.)" id="rate" min={1} max={12} step={0.05} value={interestRate} unit=" %" onValueChange={setInterestRate} />
                        
                        <div>
                            <div className="flex justify-between items-center mb-2">
                                <label className="font-medium text-gray-900 dark:text-white">Time Period</label>
                                <div className="flex bg-gray-200 dark:bg-gray-700 rounded-full p-0.5">
                                    <button onClick={() => handleTenureUnitChange('years')} className={`px-3 py-1 text-xs rounded-full ${tenureUnit === 'years' ? 'bg-brand-primary text-white' : ''}`}>Years</button>
                                    <button onClick={() => handleTenureUnitChange('months')} className={`px-3 py-1 text-xs rounded-full ${tenureUnit === 'months' ? 'bg-brand-primary text-white' : ''}`}>Months</button>
                                </div>
                            </div>
                            <SliderInput label="" id="time" min={currentTenureConfig.min} max={currentTenureConfig.max} step={currentTenureConfig.step} value={tenure} unit={currentTenureConfig.unit} onValueChange={setTenure} />
                        </div>

                        <Button onClick={calculateFD} className="w-full">Calculate</Button>
                    </div>
                </div>

                <div className="lg:col-span-2" ref={resultsRef}>
                    {results ? (
                        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg h-full">
                            <h3 className="text-xl font-bold mb-4 text-center">Your FD Projection</h3>
                            <div className="text-center mb-6">
                                <p className="text-lg text-gray-500 dark:text-gray-400">Maturity Value</p>
                                <p className="text-4xl font-extrabold text-brand-primary dark:text-brand-light">{formatCurrency(results.maturityValue)}</p>
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div className="text-center">
                                    <p className="text-sm text-gray-500 dark:text-gray-400">Invested Amount</p>
                                    <p className="text-xl font-semibold">{formatCurrency(results.investedAmount)}</p>
                                </div>
                                <div className="text-center">
                                    <p className="text-sm text-gray-500 dark:text-gray-400">Interest Earned</p>
                                    <p className="text-xl font-semibold">{formatCurrency(results.interestEarned)}</p>
                                </div>
                            </div>
                            <div className="mt-6">
                                <DonutChart labels={['Principal Amount', 'Interest Earned']} data={[results.investedAmount, results.interestEarned]} theme={theme} />
                            </div>
                        </div>
                    ) : (
                         <div className="flex items-center justify-center h-full bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg min-h-[400px]">
                            <p className="text-gray-500 dark:text-gray-400 text-center">Enter your FD details to see your guaranteed returns.</p>
                        </div>
                    )}
                </div>
            </div>

            <Faq faqs={FD_FAQS} />
            <RelatedCalculators currentPath={APP_ROUTES.FD} />
        </div>
    );
};

export default FDCalculatorPage;
