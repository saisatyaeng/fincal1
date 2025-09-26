import React, { useState, useRef } from 'react';
import SliderInput from '../components/ui/SliderInput';
import Button from '../components/ui/Button';
import Seo from '../components/Seo';
import Faq from '../components/Faq';
import { PPF_FAQS, APP_ROUTES } from '../constants';
import RelatedCalculators from '../components/RelatedCalculators';
import LineChart from '../components/ui/LineChart';
import { Theme, PPFData } from '../types';

interface PageProps {
    theme: Theme;
}

const PPFCalculatorPage: React.FC<PageProps> = ({ theme }) => {
    const [yearlyInvestment, setYearlyInvestment] = useState(150000);
    const [interestRate, setInterestRate] = useState(7.1);
    const [tenure, setTenure] = useState(15);
    
    const [results, setResults] = useState<{
        investedAmount: number;
        interestEarned: number;
        maturityValue: number;
        breakdown: PPFData[];
        chartData: { labels: string[], totalInvested: number[], totalValue: number[] };
    } | null>(null);
    const resultsRef = useRef<HTMLDivElement>(null);

    const calculatePPF = () => {
        const P = yearlyInvestment;
        const r = interestRate / 100;
        const t = tenure;

        const breakdown: PPFData[] = [];
        let currentBalance = 0;
        let totalInvested = 0;
        
        const chartLabels = ['Year 0'];
        const chartTotalInvested = [0];
        const chartTotalValue = [0];

        for (let year = 1; year <= t; year++) {
            const openingBalance = currentBalance;
            // Assuming investment is made at the start of the year
            currentBalance += P;
            totalInvested += P;
            const interestForYear = currentBalance * r;
            currentBalance += interestForYear;

            breakdown.push({
                year: `Year ${year}`,
                openingBalance: formatCurrency(openingBalance),
                invested: formatCurrency(P),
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

    return (
        <div className="space-y-12">
            <Seo
                title="PPF Calculator"
                description="Calculate the maturity value of your Public Provident Fund (PPF) investment. Project your returns for 15, 20, or 25 years with our easy-to-use PPF calculator."
                schema={{
                    "@context": "https://schema.org",
                    "@type": "FAQPage",
                    "mainEntity": PPF_FAQS.map(faq => ({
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
                <h1 className="text-3xl font-bold text-brand-primary dark:text-brand-light">PPF Calculator</h1>
                <p className="mt-2 text-gray-600 dark:text-gray-400">Estimate the future value of your tax-saving PPF investment.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-1 bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg self-start">
                    <h2 className="text-2xl font-bold mb-6 text-center">Investment Details</h2>
                    <div className="space-y-6">
                        <SliderInput label="Yearly Investment" id="yearlyInvestment" min={500} max={150000} step={500} value={yearlyInvestment} unit=" ₹" onValueChange={setYearlyInvestment} />
                        <SliderInput label="Interest Rate (p.a.)" id="rate" min={5} max={10} step={0.05} value={interestRate} unit=" %" onValueChange={setInterestRate} />
                        <SliderInput
                            label="Time Period"
                            id="ppf-tenure"
                            min={15}
                            max={50}
                            step={1}
                            value={tenure}
                            unit=" Yrs"
                            onValueChange={setTenure}
                        />
                        <Button onClick={calculatePPF} className="w-full">Calculate</Button>
                    </div>
                </div>

                <div className="lg:col-span-2" ref={resultsRef}>
                    {results ? (
                        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg h-full">
                            <h3 className="text-xl font-bold mb-4 text-center">PPF Projection for {tenure} Years</h3>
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
                            <p className="text-gray-500 dark:text-gray-400 text-center">Enter your investment details and select a tenure to see your PPF growth.</p>
                        </div>
                    )}
                </div>
            </div>
            
            {hasResults && (
                 <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg">
                    <div className="text-center mb-6">
                        <h3 className="text-xl font-bold">Tax Saving Benefits of PPF</h3>
                        <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto mt-2 text-sm">PPF is a powerful tool for tax planning. It falls under the Exempt-Exempt-Exempt (EEE) category, which means your investment, interest, and maturity amount are all tax-free.</p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
                         <div className="bg-blue-50 dark:bg-gray-900 p-4 rounded-lg">
                            <h4 className="font-bold">Investment Deduction</h4>
                            <p className="text-sm">Up to ₹1.5 Lakh investment is deductible under Section 80C.</p>
                        </div>
                        <div className="bg-blue-50 dark:bg-gray-900 p-4 rounded-lg">
                            <h4 className="font-bold">Tax-Free Interest</h4>
                            <p className="text-sm">The interest you earn each year is completely tax-free.</p>
                        </div>
                         <div className="bg-blue-50 dark:bg-gray-900 p-4 rounded-lg">
                            <h4 className="font-bold">Tax-Free Maturity</h4>
                            <p className="text-sm">The final maturity amount you receive is also fully exempt from tax.</p>
                        </div>
                    </div>
                </div>
            )}

            {hasResults && (
                <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg">
                    <h3 className="text-xl font-bold text-center mb-4">Year-by-Year Breakdown for {tenure} Years</h3>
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

            <Faq faqs={PPF_FAQS} />
            <RelatedCalculators currentPath={APP_ROUTES.PPF} />
        </div>
    );
};

export default PPFCalculatorPage;