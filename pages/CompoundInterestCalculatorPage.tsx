
import React, { useState, useRef } from 'react';
import SliderInput from '../components/ui/SliderInput';
import Button from '../components/ui/Button';
import Seo from '../components/Seo';
import Faq from '../components/Faq';
import { COMPOUND_INTEREST_FAQS, APP_ROUTES } from '../constants';
import RelatedCalculators from '../components/RelatedCalculators';
import LineChart from '../components/ui/LineChart';
import { Theme, CompoundInterestData } from '../types';

interface PageProps {
    theme: Theme;
}

const CompoundInterestCalculatorPage: React.FC<PageProps> = ({ theme }) => {
    const [initialInvestment, setInitialInvestment] = useState(100000);
    const [monthlyContribution, setMonthlyContribution] = useState(10000);
    const [interestRate, setInterestRate] = useState(12);
    const [tenure, setTenure] = useState(10);
    const [tenureUnit, setTenureUnit] = useState<'years' | 'months'>('years');

    const [results, setResults] = useState<{
        investedAmount: number;
        interestEarned: number;
        maturityValue: number;
        breakdown: CompoundInterestData[];
        chartData: { labels: string[], totalInvested: number[], totalValue: number[] };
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

    const calculateCompoundInterest = () => {
        const P = initialInvestment;
        const M = monthlyContribution;
        const r = interestRate / 100;
        const t = tenureInYears;

        const breakdown: CompoundInterestData[] = [];
        let currentBalance = P;
        let totalInvested = P;

        const chartLabels = ['Year 0'];
        const chartTotalInvested = [P];
        const chartTotalValue = [P];

        for (let year = 1; year <= t; year++) {
            const openingBalance = currentBalance;
            const yearInvestment = M * 12;
            totalInvested += yearInvestment;

            let balanceAtYearEnd = openingBalance * (1 + r);
            for (let month = 1; month <= 12; month++) {
                balanceAtYearEnd += M * Math.pow(1 + r / 12, 12 - month + 1);
            }
             balanceAtYearEnd -= M*12; // Adjust for principal
            
            const interestForYear = balanceAtYearEnd - openingBalance - yearInvestment;
            currentBalance = openingBalance + yearInvestment + interestForYear;
            
            breakdown.push({
                year,
                openingBalance: formatCurrency(openingBalance),
                invested: formatCurrency(yearInvestment),
                interest: formatCurrency(interestForYear),
                closingBalance: formatCurrency(currentBalance),
            });
            
            chartLabels.push(`Year ${year}`);
            chartTotalInvested.push(totalInvested);
            chartTotalValue.push(currentBalance);
        }

        const maturityValue = currentBalance;
        const interestEarned = maturityValue - totalInvested;
        
        setResults({
            investedAmount: totalInvested,
            interestEarned: interestEarned,
            maturityValue: maturityValue,
            breakdown: breakdown,
            chartData: { labels: chartLabels, totalInvested: chartTotalInvested, totalValue: chartTotalValue }
        });

        setTimeout(() => {
            resultsRef.current?.scrollIntoView({ behavior: 'smooth' });
        }, 100);
    };
    
    const formatCurrency = (value: number) => {
         return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', minimumFractionDigits: 0 }).format(value);
    };

    const hasResults = !!results;

    const currentTenureConfig = tenureUnit === 'years'
        ? { min: 1, max: 40, step: 1, unit: ' Yrs' }
        : { min: 12, max: 480, step: 1, unit: ' Mths' };

    return (
        <div className="space-y-12">
            <Seo
                title="Compound Interest Calculator"
                description="Calculate the power of compound interest on your investments over time. See how your initial investment and monthly contributions can grow."
            />
            <div className="text-center">
                <h1 className="text-3xl font-bold text-brand-primary dark:text-brand-light">Compound Interest Calculator</h1>
                <p className="mt-2 text-gray-600 dark:text-gray-400">Visualize the magic of compounding on your investments.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-1 bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg self-start">
                    <h2 className="text-2xl font-bold mb-6 text-center">Investment Details</h2>
                    <div className="space-y-6">
                        <SliderInput label="Initial Investment" id="initialInvestment" min={0} max={1000000} step={10000} value={initialInvestment} unit=" ₹" onValueChange={setInitialInvestment} />
                        <SliderInput label="Monthly Contribution" id="monthly" min={0} max={100000} step={500} value={monthlyContribution} unit=" ₹" onValueChange={setMonthlyContribution} />
                        <SliderInput label="Annual Interest Rate" id="rate" min={1} max={30} step={0.5} value={interestRate} unit=" %" onValueChange={setInterestRate} />
                        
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
                        
                        <Button onClick={calculateCompoundInterest} className="w-full">Calculate</Button>
                    </div>
                </div>

                <div className="lg:col-span-2" ref={resultsRef}>
                    {results ? (
                        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg h-full">
                            <h3 className="text-xl font-bold mb-4 text-center">Your Investment Projection</h3>
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center mb-6">
                                <div><p className="text-sm text-gray-500 dark:text-gray-400">Total Invested</p><p className="text-2xl font-semibold">{formatCurrency(results.investedAmount)}</p></div>
                                <div><p className="text-sm text-gray-500 dark:text-gray-400">Interest Earned</p><p className="text-2xl font-semibold">{formatCurrency(results.interestEarned)}</p></div>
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
                            <p className="text-gray-500 dark:text-gray-400 text-center">Enter your investment details to see your potential growth.</p>
                        </div>
                    )}
                </div>
            </div>

            {hasResults && (
                <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg">
                    <h3 className="text-xl font-bold text-center mb-4">Year-by-Year Breakdown</h3>
                    <div className="max-h-96 overflow-y-auto">
                        <table className="w-full text-sm text-left text-gray-500 dark:text-gray-400">
                             <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400 sticky top-0">
                                <tr>
                                    <th className="py-3 px-6">Year</th>
                                    <th className="py-3 px-6">Opening Balance</th>
                                    <th className="py-3 px-6">Amount Invested</th>
                                    <th className="py-3 px-6">Interest Earned</th>
                                    <th className="py-3 px-6">Closing Balance</th>
                                </tr>
                            </thead>
                            <tbody>
                                {results.breakdown.map((row) => (
                                    <tr key={row.year} className="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
                                        <td className="py-4 px-6 font-semibold">{row.year}</td>
                                        <td className="py-4 px-6">{row.openingBalance}</td>
                                        <td className="py-4 px-6">{row.invested}</td>
                                        <td className="py-4 px-6">{row.interest}</td>
                                        <td className="py-4 px-6 font-semibold">{row.closingBalance}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}

            <Faq faqs={COMPOUND_INTEREST_FAQS} />
            <RelatedCalculators currentPath={APP_ROUTES.COMPOUND_INTEREST} />
        </div>
    );
};

export default CompoundInterestCalculatorPage;
