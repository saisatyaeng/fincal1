
import React, { useState, useRef } from 'react';
import SliderInput from '../components/ui/SliderInput';
import Button from '../components/ui/Button';
import Seo from '../components/Seo';
import Faq from '../components/Faq';
import { SIP_FAQS, APP_ROUTES } from '../constants';
import RelatedCalculators from '../components/RelatedCalculators';
import LineChart from '../components/ui/LineChart';
import { Theme } from '../types';

interface PageProps {
    theme: Theme;
}

const SIPCalculatorPage: React.FC<PageProps> = ({ theme }) => {
    const [monthlyInvestment, setMonthlyInvestment] = useState(10000);
    const [expectedReturn, setExpectedReturn] = useState(12);
    const [timePeriod, setTimePeriod] = useState(10);
    const [tenureUnit, setTenureUnit] = useState<'years' | 'months'>('years');
    
    const [results, setResults] = useState<{
        investedAmount: number;
        estimatedReturns: number;
        maturityValue: number;
        chartData: { labels: string[], totalInvested: number[], totalValue: number[] };
    } | null>(null);
    const resultsRef = useRef<HTMLDivElement>(null);

    const tenureInMonths = tenureUnit === 'years' ? timePeriod * 12 : timePeriod;
    const tenureInYears = tenureUnit === 'months' ? timePeriod / 12 : timePeriod;

    const handleTenureUnitChange = (newUnit: 'years' | 'months') => {
        if (newUnit === tenureUnit) return;

        if (newUnit === 'months') {
            setTimePeriod(Math.round(timePeriod * 12));
        } else {
            setTimePeriod(Math.round(timePeriod / 12));
        }
        setTenureUnit(newUnit);
    };

    const calculateSIP = () => {
        const P = monthlyInvestment;
        const r = expectedReturn / 100 / 12; // monthly rate of return
        const n = tenureInMonths;

        const maturityValue = P * (((Math.pow(1 + r, n) - 1) / r) * (1 + r));
        const investedAmount = P * n;
        const estimatedReturns = maturityValue - investedAmount;

        const chartLabels = ['Start'];
        const chartTotalInvested = [0];
        const chartTotalValue = [0];

        for (let year = 1; year <= tenureInYears; year++) {
            const currentMonths = year * 12;
            const value = P * (((Math.pow(1 + r, currentMonths) - 1) / r) * (1 + r));
            chartLabels.push(`Year ${year}`);
            chartTotalInvested.push(P * currentMonths);
            chartTotalValue.push(value);
        }
        
        setResults({
            investedAmount,
            estimatedReturns,
            maturityValue,
            chartData: { labels: chartLabels, totalInvested: chartTotalInvested, totalValue: chartTotalValue },
        });

        setTimeout(() => {
            resultsRef.current?.scrollIntoView({ behavior: 'smooth' });
        }, 100);
    };
    
    const formatCurrency = (value: number) => {
         return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', minimumFractionDigits: 0 }).format(value);
    };
    
    const currentTenureConfig = tenureUnit === 'years'
        ? { min: 1, max: 40, step: 1, unit: ' Yrs' }
        : { min: 12, max: 480, step: 1, unit: ' Mths' };

    return (
        <div className="space-y-12">
            <Seo
                title="SIP Calculator"
                description="Calculate the future value of your Systematic Investment Plan (SIP) investments. See how your money can grow with the power of compounding."
                 schema={{
                    "@context": "https://schema.org",
                    "@type": "FAQPage",
                    "mainEntity": SIP_FAQS.map(faq => ({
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
                <h1 className="text-3xl font-bold text-brand-primary dark:text-brand-light">SIP Calculator</h1>
                <p className="mt-2 text-gray-600 dark:text-gray-400">Project the future value of your SIP investments.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-1 bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg self-start">
                    <h2 className="text-2xl font-bold mb-6 text-center">Investment Details</h2>
                    <div className="space-y-6">
                        <SliderInput label="Monthly Investment" id="monthlyInvestment" min={500} max={100000} step={500} value={monthlyInvestment} unit=" ₹" onValueChange={setMonthlyInvestment} />
                        <SliderInput label="Expected Return Rate (p.a.)" id="rate" min={1} max={30} step={0.5} value={expectedReturn} unit=" %" onValueChange={setExpectedReturn} />
                        
                        <div>
                            <div className="flex justify-between items-center mb-2">
                                <label className="font-medium text-gray-900 dark:text-white">Time Period</label>
                                <div className="flex bg-gray-200 dark:bg-gray-700 rounded-full p-0.5">
                                    <button onClick={() => handleTenureUnitChange('years')} className={`px-3 py-1 text-xs rounded-full ${tenureUnit === 'years' ? 'bg-brand-primary text-white' : ''}`}>Years</button>
                                    <button onClick={() => handleTenureUnitChange('months')} className={`px-3 py-1 text-xs rounded-full ${tenureUnit === 'months' ? 'bg-brand-primary text-white' : ''}`}>Months</button>
                                </div>
                            </div>
                            <SliderInput label="" id="time" min={currentTenureConfig.min} max={currentTenureConfig.max} step={currentTenureConfig.step} value={timePeriod} unit={currentTenureConfig.unit} onValueChange={setTimePeriod} />
                        </div>
                        
                        <Button onClick={calculateSIP} className="w-full">Calculate</Button>
                    </div>
                </div>

                <div className="lg:col-span-2" ref={resultsRef}>
                    {results ? (
                        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg h-full">
                            <h3 className="text-xl font-bold mb-4 text-center">Your SIP Projection</h3>
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center mb-6">
                                <div><p className="text-sm text-gray-500 dark:text-gray-400">Invested Amount</p><p className="text-2xl font-semibold">{formatCurrency(results.investedAmount)}</p></div>
                                <div><p className="text-sm text-gray-500 dark:text-gray-400">Estimated Returns</p><p className="text-2xl font-semibold">{formatCurrency(results.estimatedReturns)}</p></div>
                                <div><p className="text-sm text-gray-500 dark:text-gray-400">Maturity Value</p><p className="text-2xl font-semibold">{formatCurrency(results.maturityValue)}</p></div>
                            </div>
                            <LineChart
                                theme={theme}
                                labels={results.chartData.labels}
                                datasets={[
                                    { label: 'Total Value', data: results.chartData.totalValue, borderColor: '#3b82f6', backgroundColor: 'rgba(59, 130, 246, 0.2)', fill: true },
                                    { label: 'Total Invested', data: results.chartData.totalInvested, borderColor: '#6b7280', backgroundColor: 'transparent' },
                                ]}
                            />
                        </div>
                    ) : (
                         <div className="flex items-center justify-center h-full bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg min-h-[400px]">
                            <p className="text-gray-500 dark:text-gray-400 text-center">Enter your investment details to see your potential wealth creation.</p>
                        </div>
                    )}
                </div>
            </div>

            <Faq faqs={SIP_FAQS} />
            <RelatedCalculators currentPath={APP_ROUTES.SIP} />
        </div>
    );
};

export default SIPCalculatorPage;
