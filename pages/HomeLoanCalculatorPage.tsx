
import React from 'react';
import EMICalculator from '../components/EMICalculator';
import Seo from '../components/Seo';
import { Theme } from '../types';
import Faq from '../components/Faq';
import { APP_ROUTES, HOME_LOAN_FAQS } from '../constants';

interface PageProps {
    theme: Theme;
}

const HomeLoanCalculatorPage: React.FC<PageProps> = ({ theme }) => {
    return (
        <div className="space-y-12">
            <Seo
                title="Home Loan EMI Calculator"
                description="Calculate your monthly home loan EMI (Equated Monthly Installment) with our easy-to-use calculator. See a detailed amortization schedule for your loan."
            />
             <div className="text-center">
                <h1 className="text-3xl font-bold text-brand-primary dark:text-brand-light">Home Loan EMI Calculator</h1>
                <p className="mt-2 text-gray-600 dark:text-gray-400">Plan your dream home by calculating your monthly loan payments.</p>
            </div>
            {/* Fix: Added the required 'currentPath' prop to EMICalculator. */}
            <EMICalculator
                theme={theme}
                title="Home Loan EMI Calculator"
                amountConfig={{
                    min: 100000,
                    max: 50000000,
                    step: 100000,
                    initial: 5000000,
                    unit: ' ₹',
                    label: 'Loan Amount',
                }}
                interestConfig={{
                    min: 6,
                    max: 15,
                    step: 0.05,
                    initial: 8.5,
                    unit: ' %',
                    label: 'Interest Rate (p.a.)',
                }}
                tenureConfig={{
                    min: 1,
                    max: 30,
                    step: 1,
                    initial: 20,
                    unit: ' Yrs',
                    label: 'Loan Tenure',
                }}
                currentPath={APP_ROUTES.HOME_LOAN}
            />
            <Faq faqs={HOME_LOAN_FAQS} />
        </div>
    );
};

export default HomeLoanCalculatorPage;
