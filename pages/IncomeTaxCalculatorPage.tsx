import React, { useState, useRef } from 'react';
import Seo from '../components/Seo';
import Faq from '../components/Faq';
import RelatedCalculators from '../components/RelatedCalculators';
import { INCOME_TAX_FAQS, APP_ROUTES } from '../constants';
import Button from '../components/ui/Button';

// Utility to format currency
const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(value);
};

const IncomeTaxCalculatorPage: React.FC = () => {
    // State for inputs
    const [grossIncome, setGrossIncome] = useState<string>("");
    const [basicSalary, setBasicSalary] = useState<string>(""); 
    const [isMetro, setIsMetro] = useState(true);
    const [hraReceived, setHraReceived] = useState<string>("");
    const [rentPaid, setRentPaid] = useState<string>("");
    const [sec80c, setSec80c] = useState<string>("");
    const [sec80d, setSec80d] = useState<string>("");
    const [homeLoanInterest, setHomeLoanInterest] = useState<string>("");
    const [ageGroup, setAgeGroup] = useState<'below60' | '60to80' | 'above80'>('below60');
    
    const resultsRef = useRef<HTMLDivElement>(null);
    
    const [results, setResults] = useState<{
        newRegime: { taxable: number; tax: number; };
        oldRegime: { taxable: number; tax: number; };
        tips: string[];
    } | null>(null);

    const handleInputChange = (setter: React.Dispatch<React.SetStateAction<string>>) => (e: React.ChangeEvent<HTMLInputElement>) => {
        setter(e.target.value);
    };

    const calculateTaxes = () => {
        const nGrossIncome = Number(grossIncome) || 0;
        const nBasicSalary = Number(basicSalary) || 0;
        const nHraReceived = Number(hraReceived) || 0;
        const nRentPaid = Number(rentPaid) || 0;
        const nSec80c = Number(sec80c) || 0;
        const nSec80d = Number(sec80d) || 0;
        const nHomeLoanInterest = Number(homeLoanInterest) || 0;

        // --- NEW REGIME CALCULATION (FY 2024-25) ---
        const standardDeductionNew = nGrossIncome > 0 ? 50000 : 0;
        const taxableIncomeNew = Math.max(0, nGrossIncome - standardDeductionNew);

        let taxNew = 0;
        if (taxableIncomeNew <= 700000) {
            taxNew = 0;
        } else {
            let tempTax = 0;
            const income = taxableIncomeNew;
            if (income > 1500000) tempTax += (income - 1500000) * 0.30;
            if (income > 1200000) tempTax += (Math.min(income, 1500000) - 1200000) * 0.20;
            if (income > 900000) tempTax += (Math.min(income, 1200000) - 900000) * 0.15;
            if (income > 600000) tempTax += (Math.min(income, 900000) - 600000) * 0.10;
            if (income > 300000) tempTax += (Math.min(income, 600000) - 300000) * 0.05;
            taxNew = tempTax;
        }

        // --- OLD REGIME CALCULATION (FY 2024-25) ---
        const standardDeductionOld = nGrossIncome > 0 ? 50000 : 0;
        
        const hraExemption = Math.min(
            nHraReceived,
            nRentPaid - (0.10 * nBasicSalary),
            isMetro ? (0.50 * nBasicSalary) : (0.40 * nBasicSalary)
        );
        const validHraExemption = Math.max(0, hraExemption);
        
        const ded80c = Math.min(nSec80c, 150000);
        const ded80d = Math.min(nSec80d, ageGroup === 'below60' ? 25000 : 50000);
        const dedHomeLoan = Math.min(nHomeLoanInterest, 200000);

        const totalDeductionsOld = standardDeductionOld + validHraExemption + ded80c + ded80d + dedHomeLoan;
        const taxableIncomeOld = Math.max(0, nGrossIncome - totalDeductionsOld);

        let taxOld = 0;
        let basicExemptionLimit = 250000;
        if(ageGroup === '60to80') basicExemptionLimit = 300000;
        if(ageGroup === 'above80') basicExemptionLimit = 500000;

        if (taxableIncomeOld <= 500000) {
            taxOld = 0;
        } else {
            let tempTax = 0;
            const income = taxableIncomeOld;
            if (income > 1000000) tempTax += (income - 1000000) * 0.30;
            if (income > 500000) tempTax += (Math.min(income, 1000000) - 500000) * 0.20;
            if (income > basicExemptionLimit) tempTax += (Math.min(income, 500000) - basicExemptionLimit) * 0.05;
            taxOld = tempTax;
        }

        const finalTaxNew = taxNew > 0 ? taxNew + (taxNew * 0.04) : 0;
        const finalTaxOld = taxOld > 0 ? taxOld + (taxOld * 0.04) : 0;
        
        const tips = [];
        if(finalTaxOld < finalTaxNew) {
            tips.push(`Based on your deductions, the **Old Regime is more beneficial**, saving you ${formatCurrency(finalTaxNew - finalTaxOld)}.`);
        } else {
            tips.push(`The **New Regime is more beneficial** for you, saving you ${formatCurrency(finalTaxOld - finalTaxNew)}.`);
        }

        if(nSec80c < 150000 && nGrossIncome > 0) {
            tips.push(`You can save more tax under the Old Regime by investing up to **${formatCurrency(150000 - nSec80c)} more** in 80C options like PPF or ELSS.`);
        }
        
        if(nSec80d === 0 && nGrossIncome > 0) {
             tips.push(`Consider getting **health insurance**. You can claim a deduction of up to ₹25,000 (or ₹50,000 for senior citizens) under Section 80D in the Old Regime.`);
        }
        
         if (validHraExemption > 0) {
            tips.push(`You have successfully claimed an HRA exemption of **${formatCurrency(validHraExemption)}** under the Old Regime.`);
        }

        setResults({
            newRegime: { taxable: taxableIncomeNew, tax: finalTaxNew },
            oldRegime: { taxable: taxableIncomeOld, tax: finalTaxOld },
            tips
        });
        
        setTimeout(() => {
            resultsRef.current?.scrollIntoView({ behavior: 'smooth' });
        }, 100);
    };
    
    const ResultCard = ({ title, taxableIncome, taxPayable, isRecommended }: { title: string, taxableIncome: number, taxPayable: number, isRecommended: boolean }) => (
        <div className={`p-6 rounded-lg border-2 ${isRecommended ? 'border-brand-accent bg-green-50 dark:bg-gray-700' : 'bg-gray-50 dark:bg-gray-800'}`}>
            <h3 className="text-xl font-bold mb-4">{title} {isRecommended && <span className="text-sm font-normal text-green-600 dark:text-green-400">(Recommended)</span>}</h3>
            <div className="space-y-2">
                <div className="flex justify-between"><span>Taxable Income:</span> <span className="font-semibold">{formatCurrency(taxableIncome)}</span></div>
                <div className="flex justify-between text-2xl font-bold text-brand-primary dark:text-brand-light"><span>Tax Payable:</span> <span>{formatCurrency(taxPayable)}</span></div>
            </div>
        </div>
    );
    
     const TipCard = ({ tips }: { tips: string[] }) => (
        <div className="mt-8 bg-blue-50 dark:bg-gray-900 p-6 rounded-lg">
            <h3 className="text-xl font-bold text-center mb-4 text-brand-primary dark:text-blue-300">Personalized Tax Saving Tips</h3>
            <div className="space-y-3">
                {tips.map((tip, index) => (
                    <div key={index} className="flex items-start">
                        <span className="text-green-500 mr-3 mt-1">&#10004;</span>
                        <p className="text-sm" dangerouslySetInnerHTML={{ __html: tip.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') }} />
                    </div>
                ))}
            </div>
        </div>
    );

    const InputField = ({ label, id, value, onChange, placeholder }: { label: string, id: string, value: string, onChange: (e: React.ChangeEvent<HTMLInputElement>) => void, placeholder: string }) => (
        <div>
            <label htmlFor={id} className="block mb-1 text-sm font-medium">{label}</label>
            <input id={id} type="number" value={value} onChange={onChange} placeholder={placeholder} className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:text-white" />
        </div>
    );

    return (
        <div className="space-y-12">
            <Seo
                title="Income Tax Calculator FY 2024-25"
                description="Calculate your income tax for FY 2024-25 (AY 2025-26) under both the new and old tax regimes. Find out which regime is more beneficial for you."
                schema={{
                    "@context": "https://schema.org",
                    "@type": "FAQPage",
                    "mainEntity": INCOME_TAX_FAQS.map(faq => ({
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
                <h1 className="text-3xl font-bold text-brand-primary dark:text-brand-light">Income Tax Calculator (FY 2024-25)</h1>
                <p className="mt-2 text-gray-600 dark:text-gray-400">Compare the Old and New tax regimes to maximize your savings.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-1 bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg self-start">
                    <h2 className="text-2xl font-bold mb-6 text-center">Your Financials</h2>
                    <div className="space-y-4">
                         <div>
                            <label htmlFor="ageGroup" className="block mb-2 text-sm font-medium">Your Age Group</label>
                            <select id="ageGroup" value={ageGroup} onChange={e => setAgeGroup(e.target.value as any)} className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:text-white">
                                <option value="below60">Below 60 years</option>
                                <option value="60to80">60 to 80 years (Senior Citizen)</option>
                                <option value="above80">Above 80 years (Super Senior)</option>
                            </select>
                        </div>
                        <InputField label="Gross Annual Salary" id="grossIncome" value={grossIncome} onChange={handleInputChange(setGrossIncome)} placeholder="e.g., 1200000" />
                        <h3 className="text-lg font-semibold pt-4 border-t dark:border-gray-600">Deductions (for Old Regime)</h3>
                        <InputField label="Basic Salary (for HRA)" id="basicSalary" value={basicSalary} onChange={handleInputChange(setBasicSalary)} placeholder="e.g., 600000" />
                        <InputField label="Total HRA Received" id="hra" value={hraReceived} onChange={handleInputChange(setHraReceived)} placeholder="e.g., 300000" />
                        <InputField label="Total Rent Paid" id="rent" value={rentPaid} onChange={handleInputChange(setRentPaid)} placeholder="e.g., 360000" />
                        <div className="flex items-center">
                            <input type="checkbox" id="metro" checked={isMetro} onChange={e => setIsMetro(e.target.checked)} className="h-4 w-4 rounded border-gray-300 text-brand-primary focus:ring-brand-primary" />
                            <label htmlFor="metro" className="ml-2 block text-sm text-gray-900 dark:text-gray-300">I live in a metro city</label>
                        </div>
                        <InputField label="80C Investments (Max 1.5L)" id="80c" value={sec80c} onChange={handleInputChange(setSec80c)} placeholder="e.g., 150000" />
                        <InputField label="80D Medical Insurance" id="80d" value={sec80d} onChange={handleInputChange(setSec80d)} placeholder="e.g., 25000" />
                        <InputField label="Home Loan Interest" id="homeLoan" value={homeLoanInterest} onChange={handleInputChange(setHomeLoanInterest)} placeholder="e.g., 0" />
                        
                        <Button onClick={calculateTaxes} className="w-full">Calculate Tax</Button>
                    </div>
                </div>

                <div className="lg:col-span-2" ref={resultsRef}>
                    {results ? (
                        <div className="space-y-6 bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg">
                            <h2 className="text-2xl font-bold text-center mb-4">Tax Calculation Summary</h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                               <ResultCard title="New Regime" taxableIncome={results.newRegime.taxable} taxPayable={results.newRegime.tax} isRecommended={results.newRegime.tax <= results.oldRegime.tax} />
                               <ResultCard title="Old Regime" taxableIncome={results.oldRegime.taxable} taxPayable={results.oldRegime.tax} isRecommended={results.oldRegime.tax < results.newRegime.tax} />
                            </div>
                            <div className="text-center pt-4 text-sm text-gray-600 dark:text-gray-400">
                                <p>This calculation is for illustrative purposes for FY 2024-25. A standard deduction of ₹50,000 is applied where applicable. Rebates u/s 87A are also applied.</p>
                            </div>
                             <TipCard tips={results.tips} />
                        </div>
                    ) : (
                         <div className="flex items-center justify-center h-full bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg min-h-[400px]">
                            <p className="text-gray-500 dark:text-gray-400 text-center">Enter your financial details and click 'Calculate' to compare your tax liability.</p>
                        </div>
                    )}
                </div>
            </div>

            <Faq faqs={INCOME_TAX_FAQS} />
            <RelatedCalculators currentPath={APP_ROUTES.INCOME_TAX} />
        </div>
    );
};

export default IncomeTaxCalculatorPage;