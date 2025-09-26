
import React from 'react';
import EMICalculator from '../components/EMICalculator';
import Seo from '../components/Seo';
import { Theme } from '../types';
import Faq from '../components/Faq';
import { APP_ROUTES, PERSONAL_LOAN_FAQS } from '../constants';

interface PageProps {
    theme: Theme;
}

const PersonalLoanCalculatorPage: React.FC<PageProps> = ({ theme }) => {
    return (
        <div className="space-y-12">
            <Seo
                title="Personal Loan EMI Calculator"
                description="Calculate your monthly personal loan EMI (Equated Monthly Installment) with our easy-to-use calculator and plan your repayment."
            />
             <div className="text-center">
                <h1 className="text-3xl font-bold text-brand-primary dark:text-brand-light">Personal Loan EMI Calculator</h1>
                <p className="mt-2 text-gray-600 dark:text-gray-400">Estimate your EMIs to manage your personal finances better.</p>
            </div>
            {/* Fix: Added the required 'currentPath' prop to EMICalculator. */}
            <EMICalculator
                theme={theme}
                title="Personal Loan EMI Calculator"
                amountConfig={{
                    min: 10000,
                    max: 4000000,
                    step: 10000,
                    initial: 500000,
                    unit: ' ₹',
                    label: 'Loan Amount',
                }}
                interestConfig={{
                    min: 2,
                    max: 24,
                    step: 0.1,
                    initial: 11.5,
                    unit: ' %',
                    label: 'Interest Rate (p.a.)',
                }}
                tenureConfig={{
                    min: 1, // Represents 1 year
                    max: 5, // Represents 5 years
                    step: 1,
                    initial: 3, // 3 years
                    unit: ' Yrs', // Initial display unit
                    label: 'Loan Tenure',
                }}
                currentPath={APP_ROUTES.PERSONAL_LOAN}
            />
            <Faq faqs={PERSONAL_LOAN_FAQS} />
        </div>
    );
};

export default PersonalLoanCalculatorPage;
