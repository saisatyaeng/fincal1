// Fix: Implemented the LoanPrepaymentCalculatorPage component, which was missing its content, to resolve module and reference errors. This file now contains a fully functional loan prepayment calculator.
import React, { useState, useRef } from 'react';
import Seo from '../components/Seo';
import Faq from '../components/Faq';
import RelatedCalculators from '../components/RelatedCalculators';
import SliderInput from '../components/ui/SliderInput';
import Button from '../components/ui/Button';
import { LOAN_PREPAYMENT_FAQS, APP_ROUTES } from '../constants';
import { Theme, LoanPrepaymentResult } from '../types';

interface PageProps {
    theme: Theme;
}

const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', minimumFractionDigits: 0 }).format(value);
};

const LoanPrepaymentCalculatorPage: React.FC<PageProps> = ({ theme }) => {
    const [loanAmount, setLoanAmount] = useState(5000000);
    const [interestRate, setInterestRate] = useState(8.5);
    const [originalTenure, setOriginalTenure] = useState(20); // in years
    const [prepaymentAmount, setPrepaymentAmount] = useState(500000);
    const [prepaymentType, setPrepaymentType] = useState<'oneTime' | 'yearly'>('oneTime');
    
    const [results, setResults] = useState<LoanPrepaymentResult | null>(null);
    const resultsRef = useRef<HTMLDivElement>(null);

    const calculatePrepayment = () => {
        const principal = loanAmount;
        const monthlyRate = interestRate / 12 / 100;
        const originalMonths = originalTenure * 12;

        if (principal <= 0 || monthlyRate <= 0 || originalMonths <= 0) {
            setResults(null);
            return;
        }

        // Original loan calculations
        const originalEMI = (principal * monthlyRate * Math.pow(1 + monthlyRate, originalMonths)) / (Math.pow(1 + monthlyRate, originalMonths) - 1);
        const originalTotalPayment = originalEMI * originalMonths;
        const originalTotalInterest = originalTotalPayment - principal;
        
        // New loan calculations with prepayment
        let newTotalInterest = 0;
        let monthsPaid = 0;
        let balance = principal;

        if (prepaymentType === 'oneTime') {
            // Assume one-time prepayment happens at the start.
            balance -= prepaymentAmount;
        }
        
        while (balance > 0) {
            // For yearly prepayment, apply it at the beginning of each year (after month 12, 24, etc.)
            if (prepaymentType === 'yearly' && monthsPaid > 0 && monthsPaid % 12 === 0) {
                balance -= prepaymentAmount;
                if (balance <= 0) break;
            }

            const interestComponent = balance * monthlyRate;
            newTotalInterest += interestComponent;

            // If the remaining balance is less than a full EMI, the last payment is just the balance + interest.
            if (balance + interestComponent <= originalEMI) {
                monthsPaid++;
                break;
            }

            const principalComponent = originalEMI - interestComponent;
            balance -= principalComponent;
            monthsPaid++;
        }
        
        const newTenureMonths = monthsPaid;
        const interestSaved = originalTotalInterest - newTotalInterest;
        const tenureReducedTotalMonths = originalMonths - newTenureMonths;
        const tenureReducedYears = Math.floor(tenureReducedTotalMonths / 12);
        const tenureReducedMonths = tenureReducedTotalMonths % 12;

        setResults({
            originalEMI,
            originalTotalInterest,
            newTotalInterest,
            interestSaved,
            tenureReducedYears,
            tenureReducedMonths,
            newTenureMonths,
            originalTotalPayment
        });

        setTimeout(() => {
            resultsRef.current?.scrollIntoView({ behavior: 'smooth' });
        }, 100);
    };

    const hasResults = !!results;
    
    return (
        <div className="space-y-12">
            <Seo
                title="Loan Prepayment Calculator"
                description="Calculate your savings on interest and tenure by making loan prepayments. See how much you can save on your home or personal loan."
            />
            <div className="text-center">
                <h1 className="text-3xl font-bold text-brand-primary dark:text-brand-light">Loan Prepayment Calculator</h1>
                <p className="mt-2 text-gray-600 dark:text-gray-400">Find out how much you can save by prepaying your loan.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-1 bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg self-start">
                    <h2 className="text-2xl font-bold mb-6 text-center">Loan & Prepayment Details</h2>
                    <div className="space-y-6">
                        <SliderInput label="Outstanding Loan Amount" id="loanAmount" min={100000} max={20000000} step={100000} value={loanAmount} unit=" ₹" onValueChange={setLoanAmount} />
                        <SliderInput label="Interest Rate (p.a.)" id="interestRate" min={6} max={18} step={0.05} value={interestRate} unit=" %" onValueChange={setInterestRate} />
                        <SliderInput label="Remaining Tenure" id="tenure" min={1} max={30} step={1} value={originalTenure} unit=" Yrs" onValueChange={setOriginalTenure} />
                        
                        <div className="pt-4 border-t dark:border-gray-700">
                             <label className="font-medium text-gray-900 dark:text-white mb-2 block">Prepayment Type</label>
                             <div className="flex bg-gray-200 dark:bg-gray-700 rounded-full p-1">
                                <button onClick={() => setPrepaymentType('oneTime')} className={`w-full py-1 text-sm rounded-full ${prepaymentType === 'oneTime' ? 'bg-brand-primary text-white' : ''}`}>One-Time</button>
                                <button onClick={() => setPrepaymentType('yearly')} className={`w-full py-1 text-sm rounded-full ${prepaymentType === 'yearly' ? 'bg-brand-primary text-white' : ''}`}>Yearly</button>
                             </div>
                        </div>
                        <SliderInput label={prepaymentType === 'oneTime' ? "One-Time Prepayment" : "Yearly Prepayment"} id="prepaymentAmount" min={10000} max={2000000} step={10000} value={prepaymentAmount} unit=" ₹" onValueChange={setPrepaymentAmount} />

                        <Button onClick={calculatePrepayment} className="w-full">Calculate Savings</Button>
                    </div>
                </div>

                <div className="lg:col-span-2" ref={resultsRef}>
                    {hasResults && results ? (
                        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg h-full">
                            <h3 className="text-xl font-bold mb-4 text-center">Your Prepayment Savings Summary</h3>
                            <div className="text-center mb-6">
                                <p className="text-lg text-gray-500 dark:text-gray-400">Total Interest Saved</p>
                                <p className="text-4xl font-extrabold text-brand-accent dark:text-green-400">{formatCurrency(results.interestSaved)}</p>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-center">
                                <div className="bg-gray-100 dark:bg-gray-700 p-4 rounded-lg">
                                    <p className="font-semibold text-lg">{results.tenureReducedYears} Years {results.tenureReducedMonths} Months</p>
                                    <p className="text-sm text-gray-500 dark:text-gray-400">Tenure Reduced</p>
                                </div>
                                <div className="bg-gray-100 dark:bg-gray-700 p-4 rounded-lg">
                                    <p className="font-semibold text-lg">{formatCurrency(results.originalEMI)}</p>
                                    <p className="text-sm text-gray-500 dark:text-gray-400">Original Monthly EMI</p>
                                </div>
                            </div>
                            <div className="mt-6 border-t dark:border-gray-700 pt-4 space-y-2">
                                <div className="flex justify-between"><span>Original Total Interest:</span> <span className="font-semibold">{formatCurrency(results.originalTotalInterest)}</span></div>
                                <div className="flex justify-between"><span>New Total Interest:</span> <span className="font-semibold">{formatCurrency(results.newTotalInterest)}</span></div>
                                <hr className="border-dashed my-2 dark:border-gray-600"/>
                                <div className="flex justify-between"><span>Original Tenure:</span> <span className="font-semibold">{originalTenure * 12} Months</span></div>
                                <div className="flex justify-between"><span>New Tenure:</span> <span className="font-semibold">{results.newTenureMonths} Months</span></div>
                            </div>
                        </div>
                    ) : (
                         <div className="flex items-center justify-center h-full bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg min-h-[400px]">
                            <p className="text-gray-500 dark:text-gray-400 text-center">Adjust the sliders and click 'Calculate' to see your potential savings.</p>
                        </div>
                    )}
                </div>
            </div>

            <Faq faqs={LOAN_PREPAYMENT_FAQS} />
            <RelatedCalculators currentPath={APP_ROUTES.LOAN_PREPAYMENT} />
        </div>
    );
};

export default LoanPrepaymentCalculatorPage;
