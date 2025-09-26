
import React, { useState, useRef } from 'react';
import SliderInput from '../components/ui/SliderInput';
import Button from '../components/ui/Button';
import Seo from '../components/Seo';
import Faq from '../components/Faq';
import { MUTUAL_FUND_VS_FD_FAQS, APP_ROUTES } from '../constants';
import RelatedCalculators from '../components/RelatedCalculators';
import BarChart from '../components/ui/BarChart';
import { Theme, BarChartData } from '../types';

interface PageProps {
    theme: Theme;
}

const MutualFundVsFDCalculatorPage: React.FC<PageProps> = ({ theme }) => {
    const [monthlyInvestment, setMonthlyInvestment] = useState(10000);
    const [mfReturn, setMfReturn] = useState(12);
    const [fdReturn, setFdReturn] = useState(7);
    const [timePeriod, setTimePeriod] = useState(10);
    const [tenureUnit, setTenureUnit] = useState<'years' | 'months'>('years');
    
    const [results, setResults] = useState<{
        mfValue: number;
        fdValue: number;
        totalInvested: number;
        chartData: BarChartData;
    } | null>(null);
    const resultsRef = useRef<HTMLDivElement>(null);

    const tenureInMonths = tenureUnit === 'years' ? timePeriod * 12 : timePeriod;
    
    const handleTenureUnitChange = (newUnit: 'years' | 'months') => {
        if (newUnit === tenureUnit) return;

        if (newUnit === 'months') {
            setTimePeriod(Math.round(timePeriod * 12));
        } else {
            setTimePeriod(Math.round(timePeriod / 12));
        }
        setTenureUnit(newUnit);
    };

    const calculateComparison = () => {
        // Mutual Fund (SIP) calculation
        const P_mf = monthlyInvestment;
        const r_mf = mfReturn / 100 / 12;
        const n_mf = tenureInMonths;
        const mfValue = P_mf * (((Math.pow(1 + r_mf, n_mf) - 1) / r_mf) * (1 + r_mf));

        // Fixed Deposit (assuming monthly recurring deposit for fair comparison)
        const P_fd = monthlyInvestment;
        const r_fd = fdReturn / 100 / 12;
        const n_fd = tenureInMonths;
        const fdValue = P_fd * ((Math.pow(1 + r_fd, n_fd) - 1) / r_fd);

        const totalInvested = P_mf * n_mf;

        setResults({
            mfValue,
            fdValue,
            totalInvested,
            chartData: {
                labels: ['Mutual Fund (SIP)', 'Fixed Deposit (RD)'],
                datasets: [
                    {
                        label: 'Total Invested',
                        data: [totalInvested, totalInvested],
                        backgroundColor: '#6b7280', // gray-500
                    },
                    {
                        label: 'Estimated Returns',
                        data: [mfValue - totalInvested, fdValue - totalInvested],
                        backgroundColor: '#3b82f6', // brand-primary
                    },
                ],
            },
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
                title="Mutual Fund vs FD Calculator"
                description="Compare the potential returns of investing in a Mutual Fund SIP versus a Fixed Deposit (FD). Make an informed decision based on your financial goals."
            />
            <div className="text-center">
                <h1 className="text-3xl font-bold text-brand-primary dark:text-brand-light">Mutual Fund vs FD Calculator</h1>
                <p className="mt-2 text-gray-600 dark:text-gray-400">Compare potential returns from Mutual Funds against Fixed Deposits.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-1 bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg self-start">
                    <h2 className="text-2xl font-bold mb-6 text-center">Investment Details</h2>
                    <div className="space-y-6">
                        <SliderInput label="Monthly Investment" id="monthlyInvestment" min={500} max={100000} step={500} value={monthlyInvestment} unit=" ₹" onValueChange={setMonthlyInvestment} />
                        <SliderInput label="Expected MF Return (p.a.)" id="mfRate" min={1} max={30} step={0.5} value={mfReturn} unit=" %" onValueChange={setMfReturn} />
                        <SliderInput label="Fixed Deposit Rate (p.a.)" id="fdRate" min={1} max={12} step={0.05} value={fdReturn} unit=" %" onValueChange={setFdReturn} />
                        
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

                        <Button onClick={calculateComparison} className="w-full">Compare</Button>
                    </div>
                </div>

                <div className="lg:col-span-2" ref={resultsRef}>
                    {results ? (
                        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg h-full">
                            <h3 className="text-xl font-bold mb-4 text-center">Investment Comparison</h3>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-center mb-6">
                                <div className="bg-blue-50 dark:bg-gray-700/50 p-4 rounded-lg">
                                    <p className="font-semibold">Mutual Fund (SIP)</p>
                                    <p className="text-2xl font-bold text-brand-primary dark:text-blue-400">{formatCurrency(results.mfValue)}</p>
                                </div>
                                 <div className="bg-gray-100 dark:bg-gray-700/50 p-4 rounded-lg">
                                    <p className="font-semibold">Fixed Deposit (RD)</p>
                                    <p className="text-2xl font-bold">{formatCurrency(results.fdValue)}</p>
                                </div>
                            </div>
                            <p className="text-center text-sm mb-4">Total Amount Invested: <span className="font-semibold">{formatCurrency(results.totalInvested)}</span></p>
                            <BarChart
                                theme={theme}
                                labels={results.chartData.labels}
                                datasets={results.chartData.datasets}
                            />
                        </div>
                    ) : (
                        <div className="flex items-center justify-center h-full bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg min-h-[400px]">
                            <p className="text-gray-500 dark:text-gray-400 text-center">Enter your investment details to compare the potential outcomes.</p>
                        </div>
                    )}
                </div>
            </div>

            <Faq faqs={MUTUAL_FUND_VS_FD_FAQS} />
            <RelatedCalculators currentPath={APP_ROUTES.MUTUAL_FUND_VS_FD} />
        </div>
    );
};

export default MutualFundVsFDCalculatorPage;
