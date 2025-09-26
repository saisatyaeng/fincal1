
import React, { useState, useEffect, useRef } from 'react';
import SliderInput from './ui/SliderInput';
import Button from './ui/Button';
import ResultsTable from './ResultsTable';
import DonutChart from './DonutChart';
import { exportToExcel } from '../utils/exportToExcel';
import { Theme, AmortizationData } from '../types';
import RelatedCalculators from './RelatedCalculators';
import { HOME_LOAN_OFFERS, PERSONAL_LOAN_OFFERS, BALANCE_TRANSFER_OFFERS, APP_ROUTES } from '../constants';
import TopOffersCard from './TopOffersCard';


interface Config {
    min: number;
    max: number;
    step: number;
    initial: number;
    unit: string;
    label: string;
}

interface EMICalculatorProps {
    theme: Theme;
    title: string;
    amountConfig: Config;
    interestConfig: Config;
    tenureConfig: Config;
    currentPath: string;
}

const EMICalculator: React.FC<EMICalculatorProps> = ({
    theme,
    title,
    amountConfig,
    interestConfig,
    tenureConfig,
    currentPath,
}) => {
    const [loanAmount, setLoanAmount] = useState(amountConfig.initial);
    const [interestRate, setInterestRate] = useState(interestConfig.initial);
    
    const [tenure, setTenure] = useState(tenureConfig.initial);
    const [tenureUnit, setTenureUnit] = useState<'years' | 'months'>('years');
    
    const [emi, setEmi] = useState(0);
    const [totalInterest, setTotalInterest] = useState(0);
    const [totalPayment, setTotalPayment] = useState(0);
    const [amortizationData, setAmortizationData] = useState<AmortizationData[]>([]);

    const resultsRef = useRef<HTMLDivElement>(null);

    const tenureInMonths = tenureUnit === 'years' ? tenure * 12 : tenure;

    const handleTenureUnitChange = (newUnit: 'years' | 'months') => {
        if (newUnit === tenureUnit) return;

        if (newUnit === 'months') {
            setTenure(Math.round(tenure * 12));
        } else {
            setTenure(Math.round(tenure / 12));
        }
        setTenureUnit(newUnit);
    };

    const calculateEmi = () => {
        const principal = loanAmount;
        const rate = interestRate / 12 / 100;
        const time = tenureInMonths;

        if (principal > 0 && rate > 0 && time > 0) {
            const calculatedEmi = (principal * rate * Math.pow(1 + rate, time)) / (Math.pow(1 + rate, time) - 1);
            const calculatedTotalPayment = calculatedEmi * time;
            const calculatedTotalInterest = calculatedTotalPayment - principal;

            setEmi(calculatedEmi);
            setTotalPayment(calculatedTotalPayment);
            setTotalInterest(calculatedTotalInterest);
            generateAmortizationSchedule(principal, rate, time, calculatedEmi);
            
             setTimeout(() => {
                resultsRef.current?.scrollIntoView({ behavior: 'smooth' });
            }, 100);

        } else {
            setEmi(0);
            setTotalPayment(0);
            setTotalInterest(0);
            setAmortizationData([]);
        }
    };

    const generateAmortizationSchedule = (principal: number, rate: number, time: number, emi: number) => {
        let balance = principal;
        const schedule: AmortizationData[] = [];
        let totalLoanPaid = 0;

        for (let i = 1; i <= time; i++) {
            const interest = balance * rate;
            const principalPaid = emi - interest;
            balance -= principalPaid;
            totalLoanPaid += principalPaid;
            const loanPaidToDate = ((totalLoanPaid / principal) * 100).toFixed(2) + '%';
            
            schedule.push({
                month: i,
                principal: principalPaid.toFixed(2),
                interest: interest.toFixed(2),
                totalPayment: emi.toFixed(2),
                balance: balance > 0 ? balance.toFixed(2) : '0.00',
                loanPaidToDate: loanPaidToDate,
            });
        }
        setAmortizationData(schedule);
    };
    
    const handleExport = () => {
        exportToExcel({
            title,
            loanAmount,
            interestRate,
            tenure: tenureInMonths,
            tenureUnit: 'Months',
            emi,
            totalInterest,
            totalPayment,
            amortizationData,
        });
    };
    
    const formatCurrency = (value: number) => {
        return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', minimumFractionDigits: 0 }).format(value);
    };
    
    const relevantOffers = currentPath === APP_ROUTES.HOME_LOAN ? HOME_LOAN_OFFERS : PERSONAL_LOAN_OFFERS;

    const hasResults = emi > 0;
    
    const currentTenureConfig = tenureUnit === 'years'
        ? { min: tenureConfig.min, max: tenureConfig.max, step: 1, unit: ' Yrs' }
        : { min: tenureConfig.min * 12, max: tenureConfig.max * 12, step: 1, unit: ' Mths' };

    return (
        <div className="space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-1 bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg self-start">
                     <h2 className="text-2xl font-bold mb-6 text-center">Loan Details</h2>
                    <div className="space-y-6">
                        <SliderInput label={amountConfig.label} id="loanAmount" min={amountConfig.min} max={amountConfig.max} step={amountConfig.step} value={loanAmount} unit={amountConfig.unit} onValueChange={setLoanAmount} />
                        <SliderInput label={interestConfig.label} id="interestRate" min={interestConfig.min} max={interestConfig.max} step={interestConfig.step} value={interestRate} unit={interestConfig.unit} onValueChange={setInterestRate} />
                        
                        <div>
                            <div className="flex justify-between items-center mb-2">
                                <label className="font-medium text-gray-900 dark:text-white">Loan Tenure</label>
                                <div className="flex bg-gray-200 dark:bg-gray-700 rounded-full p-0.5">
                                    <button onClick={() => handleTenureUnitChange('years')} className={`px-3 py-1 text-xs rounded-full ${tenureUnit === 'years' ? 'bg-brand-primary text-white' : ''}`}>Years</button>
                                    <button onClick={() => handleTenureUnitChange('months')} className={`px-3 py-1 text-xs rounded-full ${tenureUnit === 'months' ? 'bg-brand-primary text-white' : ''}`}>Months</button>
                                </div>
                            </div>
                            <SliderInput label="" id="tenure" min={currentTenureConfig.min} max={currentTenureConfig.max} step={currentTenureConfig.step} value={tenure} unit={currentTenureConfig.unit} onValueChange={setTenure} />
                        </div>

                        <Button onClick={calculateEmi} className="w-full">Calculate EMI</Button>
                    </div>
                </div>

                <div className="lg:col-span-2" ref={resultsRef}>
                    {hasResults ? (
                        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg h-full">
                            <h3 className="text-xl font-bold mb-4 text-center">Your Loan Summary</h3>
                            <div className="text-center mb-6">
                                <p className="text-lg text-gray-500 dark:text-gray-400">Monthly EMI</p>
                                <p className="text-4xl font-extrabold text-brand-primary dark:text-brand-light">{formatCurrency(emi)}</p>
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div className="text-center">
                                    <p className="text-sm text-gray-500 dark:text-gray-400">Total Interest</p>
                                    <p className="text-xl font-semibold">{formatCurrency(totalInterest)}</p>
                                </div>
                                <div className="text-center">
                                    <p className="text-sm text-gray-500 dark:text-gray-400">Total Payment</p>
                                    <p className="text-xl font-semibold">{formatCurrency(totalPayment)}</p>
                                </div>
                            </div>
                            <div className="mt-6">
                                <DonutChart labels={['Principal Amount', 'Total Interest']} data={[loanAmount, totalInterest]} theme={theme} />
                            </div>
                        </div>
                    ) : (
                         <div className="flex items-center justify-center h-full bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg min-h-[400px]">
                            <p className="text-gray-500 dark:text-gray-400">Adjust the sliders and click 'Calculate' to see your EMI details.</p>
                        </div>
                    )}
                </div>
            </div>

            {hasResults && (
                <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg">
                    <div className="flex flex-col md:flex-row justify-between items-center mb-4">
                        <h3 className="text-xl font-bold text-center md:text-left mb-4 md:mb-0">Amortization Schedule</h3>
                        <Button onClick={handleExport} variant="secondary">Export to Excel</Button>
                    </div>
                    <ResultsTable data={amortizationData} />
                </div>
            )}
            
             <div className="py-8">
                 <h2 className="text-2xl font-bold text-center mb-8">Top Loan Offers For You</h2>
                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                     {relevantOffers.map(offer => <TopOffersCard key={offer.id} offer={offer} />)}
                     {BALANCE_TRANSFER_OFFERS.map(offer => <TopOffersCard key={offer.id} offer={offer} />)}
                 </div>
             </div>
            
            <RelatedCalculators currentPath={currentPath} />
        </div>
    );
};

export default EMICalculator;
