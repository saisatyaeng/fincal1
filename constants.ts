
import { CalculatorInfo, FaqItem, CreditCard, LoanOffer } from './types';

export const APP_ROUTES = {
    HOME: '/',
    HOME_LOAN: '/home-loan-calculator',
    PERSONAL_LOAN: '/personal-loan-calculator',
    SIP: '/sip-calculator',
    FD: '/fd-calculator',
    MUTUAL_FUND_VS_FD: '/mutual-fund-vs-fd-calculator',
    INCOME_TAX: '/income-tax-calculator',
    PPF: '/ppf-calculator',
    COMPOUND_INTEREST: '/compound-interest-calculator',
    LOAN_PREPAYMENT: '/loan-prepayment-calculator',
    CREDIT_CARDS: '/credit-cards',
    BLOG: '/blog',
    NEWS: '/financial-news',
    AI_ADVISOR: '/ai-advisor',
};

export const CALCULATORS: CalculatorInfo[] = [
    {
        path: APP_ROUTES.INCOME_TAX,
        title: 'Income Tax Calculator',
        description: 'Compare old & new tax regimes for FY 2024-25 to find your best option.',
    },
    {
        path: APP_ROUTES.HOME_LOAN,
        title: 'Home Loan EMI Calculator',
        description: 'Calculate your monthly home loan EMI and see a detailed amortization schedule.',
    },
    {
        path: APP_ROUTES.PERSONAL_LOAN,
        title: 'Personal Loan EMI Calculator',
        description: 'Estimate your monthly payments for personal loans to manage your finances better.',
    },
    {
        path: APP_ROUTES.SIP,
        title: 'SIP Calculator',
        description: 'Project the future value of your SIP investments and see the power of compounding.',
    },
    {
        path: APP_ROUTES.LOAN_PREPAYMENT,
        title: 'Loan Prepayment Calculator',
        description: 'Find out how much you can save in interest and tenure by prepaying your loan.',
    },
    {
        path: APP_ROUTES.COMPOUND_INTEREST,
        title: 'Compound Interest Calculator',
        description: 'Visualize how your investment can grow over time with the power of compounding.',
    },
    {
        path: APP_ROUTES.PPF,
        title: 'PPF Calculator',
        description: 'Estimate the future value of your tax-saving Public Provident Fund investment.',
    },
    {
        path: APP_ROUTES.FD,
        title: 'Fixed Deposit (FD) Calculator',
        description: 'Calculate the maturity amount and interest earned on your Fixed Deposit investments.',
    },
    {
        path: APP_ROUTES.MUTUAL_FUND_VS_FD,
        title: 'Mutual Fund vs FD Calculator',
        description: 'Compare potential returns from Mutual Funds against Fixed Deposits.',
    },
];

// FAQs
export const HOME_LOAN_FAQS: FaqItem[] = [
    { question: "What is a Home Loan EMI?", answer: "An EMI (Equated Monthly Installment) is the fixed amount you pay to the lender each month. It includes both principal and interest components, ensuring the loan is fully repaid over the agreed tenure." },
    { question: "How is my home loan eligibility determined?", answer: "Lenders assess your income, credit score (ideally 750+), existing debts, and the property's value. A stable income and good credit history significantly improve your eligibility for a higher loan amount." },
    { question: "What is the difference between fixed and floating interest rates?", answer: "A fixed interest rate remains the same throughout the loan tenure, providing predictable EMIs. A floating interest rate is linked to the bank's lending rate and can change over time, causing your EMI to fluctuate." },
    { question: "Can I prepay my home loan?", answer: "Yes. Prepaying your loan, either in part or full, reduces your outstanding principal, leading to significant savings in total interest paid. There are typically no prepayment charges on floating rate home loans." },
];

export const PERSONAL_LOAN_FAQS: FaqItem[] = [
    { question: "What is a personal loan?", answer: "A personal loan is an unsecured loan, meaning you don't need to provide collateral like property or gold. It can be used for any personal reason, such as a wedding, vacation, or medical emergency." },
    { question: "What is a good credit score for a personal loan?", answer: "A credit score of 750 or higher is considered excellent by most lenders in India. It increases your chances of quick approval and helps you get a lower interest rate." },
    { question: "What is the typical tenure for a personal loan?", answer: "Personal loan tenures usually range from 12 months (1 year) to 60 months (5 years). A shorter tenure means a higher EMI but less total interest paid, while a longer tenure means a lower EMI but more total interest." },
    { question: "What documents are required for a personal loan?", answer: "Commonly required documents include proof of identity (Aadhaar, PAN card), proof of address, and proof of income (salary slips, bank statements, ITR for self-employed)." },
];

export const SIP_FAQS: FaqItem[] = [
    { question: "What is a SIP?", answer: "A Systematic Investment Plan (SIP) is a method of investing a fixed amount in mutual funds at regular intervals (usually monthly). It promotes disciplined investing and leverages the power of compounding and rupee cost averaging." },
    { question: "What is Rupee Cost Averaging?", answer: "With SIPs, you buy more units when the market is low and fewer units when the market is high. This averages out your cost of investment over time, reducing the risk associated with market volatility." },
    { question: "Can I stop my SIP anytime?", answer: "Yes, SIPs are highly flexible. You can pause or stop your SIP at any time without a penalty. The amount you have already invested remains in the market and continues to grow." },
    { question: "What is the difference between SIP and a lump sum investment?", answer: "A SIP involves investing small, regular amounts over time, while a lump sum is a one-time large investment. SIPs are great for salaried individuals and for averaging out risk, while lump sum investments can be beneficial if you have a large amount of money and believe the market is at a good entry point." },
];

export const FD_FAQS: FaqItem[] = [
    { question: "What is a Fixed Deposit (FD)?", answer: "A Fixed Deposit is a secure investment instrument offered by banks where you deposit a lump sum for a fixed period at a guaranteed interest rate. It is considered one of the safest investment options." },
    { question: "Is the interest from FDs taxable?", answer: "Yes, the interest earned on an FD is added to your total income and taxed according to your income tax slab. Banks also deduct TDS (Tax Deducted at Source) if the interest income exceeds ₹40,000 in a year (₹50,000 for senior citizens)." },
    { question: "What happens if I break an FD before maturity?", answer: "Breaking an FD before its maturity date usually results in a penalty, which is typically a 0.5% to 1% reduction in the interest rate that was applicable for the period the deposit was held." },
    { question: "What is the difference between cumulative and non-cumulative FDs?", answer: "In a cumulative FD, the interest is reinvested and paid out at maturity, benefiting from compounding. In a non-cumulative FD, interest is paid out at regular intervals (monthly, quarterly, etc.), providing a regular income stream." },
];

export const MUTUAL_FUND_VS_FD_FAQS: FaqItem[] = [
    { question: "What is the main difference between Mutual Funds and FDs?", answer: "The primary difference is risk and return. FDs offer guaranteed, low-risk returns. Mutual Funds, especially equity funds, have the potential for much higher returns but are subject to market risks and do not offer guaranteed returns." },
    { question: "Which is better for short-term goals?", answer: "For short-term goals (1-3 years), FDs or low-risk debt mutual funds are generally recommended due to their stability and capital protection. Equity mutual funds are too volatile for short-term objectives." },
    { question: "Which is more tax-efficient?", answer: "For long-term investments, equity mutual funds are generally more tax-efficient. Long-term capital gains (after 1 year) are taxed at 10% on gains above ₹1 lakh. FD interest is taxed at your income tax slab rate, which can be as high as 30%." },
    { question: "What is the minimum investment for each?", answer: "You can start an FD with as little as ₹1,000. For mutual funds, you can start a SIP with as little as ₹100 or ₹500 per month, making them highly accessible." },
];

export const INCOME_TAX_FAQS: FaqItem[] = [
    { question: "Which tax regime is the default for FY 2024-25?", answer: "For the Financial Year 2024-25 (Assessment Year 2025-26), the New Tax Regime is the default option. If you wish to use the Old Tax Regime and claim deductions, you must explicitly opt for it." },
    { question: "What is the standard deduction for FY 2024-25?", answer: "A standard deduction of ₹50,000 is available for salaried individuals and pensioners under BOTH the Old and the New Tax Regimes for FY 2024-25." },
    { question: "What is the tax rebate under Section 87A?", answer: "A tax rebate makes your final tax zero if your income is below a certain limit. For the New Regime, this limit is a taxable income of ₹7,00,000. For the Old Regime, the limit is a taxable income of ₹5,00,000." },
    { question: "What are the most common 80C investments?", answer: "The most popular investments under Section 80C to save up to ₹1.5 lakh are: Public Provident Fund (PPF), Equity Linked Savings Scheme (ELSS) mutual funds, life insurance premiums, Employees' Provident Fund (EPF), and home loan principal repayment." },
    // FIX: Corrected a syntax error from `question:-` to `question:`.
    { question: "What is HRA and how is it calculated?", answer: "House Rent Allowance (HRA) is an exemption you can claim for the rent you pay. The exemption is the minimum of: 1) Actual HRA received, 2) 50% of basic salary for metro cities (40% for non-metros), or 3) Actual rent paid minus 10% of basic salary." },
    { question: "What is the difference between Financial Year and Assessment Year?", answer: "The Financial Year (FY) is the year in which you earn your income (e.g., April 1, 2024, to March 31, 2025). The Assessment Year (AY) is the year immediately following the FY, in which you file your returns and your income is 'assessed' (e.g., April 1, 2025, to March 31, 2026)." },
];

export const PPF_FAQS: FaqItem[] = [
    { question: "What is a Public Provident Fund (PPF)?", answer: "PPF is a long-term, government-backed savings scheme in India. It offers a safe, guaranteed return and has an Exempt-Exempt-Exempt (EEE) tax status, making it a very popular tool for retirement and other long-term goals." },
    { question: "What does EEE (Exempt-Exempt-Exempt) mean?", answer: "EEE status means: 1) The amount you invest is tax-deductible under Section 80C. 2) The interest you earn is completely tax-free. 3) The final maturity amount you receive is also tax-free. This makes PPF one of the most tax-efficient investments." },
    { question: "What is the lock-in period for a PPF account?", answer: "A PPF account has a mandatory lock-in period of 15 years. After maturity, you can either withdraw the full amount or extend the account in blocks of 5 years, with or without further contributions, for as long as you wish." },
    { question: "How much can I invest in PPF in a year?", answer: "You can invest a minimum of ₹500 and a maximum of ₹1,50,000 in a PPF account in a single financial year. The investment can be made in a lump sum or in up to 12 installments." },
];

export const COMPOUND_INTEREST_FAQS: FaqItem[] = [
    { question: "What is compound interest?", answer: "Compound interest is the interest calculated on the initial principal, which also includes all of the accumulated interest from previous periods. It's often called 'interest on interest' and is the reason investments can grow exponentially over time." },
    { question: "What is the 'Rule of 72'?", answer: "The Rule of 72 is a simple mental math trick to estimate how long it will take for an investment to double. Just divide 72 by your annual interest rate. For example, at a 12% annual return, your money will approximately double every 6 years (72 / 12 = 6)." },
    { question: "What are some real-world examples of compounding?", answer: "The best examples are long-term investments like PPF, Equity Mutual Fund SIPs, and even your EPF (Employees' Provident Fund) account. All these instruments reinvest your earnings, allowing your wealth to compound and grow significantly over decades." },
    { question: "Does inflation affect compounding?", answer: "Yes. Inflation reduces the real rate of return on your investment. For your wealth to truly grow, your investment's rate of return must be higher than the rate of inflation. This is why high-growth instruments like equity mutual funds are often recommended for long-term goals." },
    { question: "What is the relationship between risk and compounding?", answer: "Generally, investments with higher potential returns (and thus faster compounding) also come with higher risk (like equity mutual funds). Safer investments (like FDs) have lower returns and slower compounding. A balanced portfolio often includes a mix of both." },
];

export const LOAN_PREPAYMENT_FAQS: FaqItem[] = [
    { question: "What is loan prepayment?", answer: "Loan prepayment means paying back a part or the entire outstanding loan amount before its official due date. This reduces your principal, which in turn reduces the total interest you pay over the life of the loan." },
    { question: "Should I reduce my EMI or my tenure after prepayment?", answer: "For maximum financial benefit, you should almost always choose to **reduce the tenure**. Keeping the EMI the same and shortening the loan period will result in the largest possible savings on total interest." },
    { question: "Are there any charges for prepaying a loan?", answer: "For floating rate home loans, banks in India are not allowed to charge a prepayment penalty. However, for fixed-rate home loans and other loans like personal or car loans, the lender may charge a penalty, typically 1-2% of the amount being prepaid." },
    { question: "What is a loan balance transfer?", answer: "A loan balance transfer is when you move your existing loan from your current lender to a new lender who is offering a lower interest rate. This is another powerful way to reduce your EMI and total interest burden, and is often considered after using a prepayment calculator to see potential savings." },
];

// MOCK DATA
export const MOCK_CREDIT_CARDS: CreditCard[] = [
    {
        id: 1,
        name: "Amazon Pay ICICI Card",
        issuer: "ICICI Bank",
        imageUrl: "https://images.unsplash.com/photo-1556742523-0857053e18f4?q=80&w=400&auto=format&fit=crop",
        features: ["5% cashback on Amazon for Prime members", "No joining or annual fees", "2% cashback on partner merchants"],
        annualFee: "Zero",
        rewardRate: "Cashback",
        applyLink: "#",
        featured: true,
    },
    {
        id: 2,
        name: "Flipkart Axis Bank Card",
        issuer: "Axis Bank",
        imageUrl: "https://images.unsplash.com/photo-1620714223084-8698df653714?q=80&w=400&auto=format&fit=crop",
        features: ["5% cashback on Flipkart & Myntra", "4% cashback on preferred partners", "Airport lounge access"],
        annualFee: "₹500",
        rewardRate: "Cashback",
        applyLink: "#"
    },
    {
        id: 3,
        name: "HDFC Regalia Gold Card",
        issuer: "HDFC Bank",
        imageUrl: "https://images.unsplash.com/photo-1614359833232-9207a11a3b33?q=80&w=400&auto=format&fit=crop",
        features: ["Complimentary lounge access worldwide", "Earn points on all retail spends", "Vouchers on reaching milestones"],
        annualFee: "₹2,500",
        rewardRate: "Reward Points",
        applyLink: "#"
    },
    {
        id: 4,
        name: "SBI Cashback Card",
        issuer: "SBI",
        imageUrl: "https://images.unsplash.com/photo-1611003221013-915934569145?q=80&w=400&auto=format&fit=crop",
        features: ["5% cashback on all online spends", "No merchant restrictions", "Auto-credit of cashback"],
        annualFee: "₹999",
        rewardRate: "Cashback",
        applyLink: "#"
    },
     {
        id: 5,
        name: "Axis Bank ACE Card",
        issuer: "Axis Bank",
        imageUrl: "https://images.unsplash.com/photo-1590650516494-2c3321949516?q=80&w=400&auto=format&fit=crop",
        features: ["5% cashback on bill payments via GPay", "4% on Swiggy, Zomato, Ola", "2% on all other spends"],
        annualFee: "₹499",
        rewardRate: "Cashback",
        applyLink: "#"
    },
     {
        id: 6,
        name: "IDFC First Millennia Card",
        issuer: "IDFC First Bank",
        imageUrl: "https://images.unsplash.com/photo-1624953587687-e27127a6c1e8?q=80&w=400&auto=format&fit=crop",
        features: ["Up to 10X reward points", "Low interest rates (from 9% p.a.)", "Interest-free cash withdrawals"],
        annualFee: "Zero",
        rewardRate: "Reward Points",
        applyLink: "#"
    }
];

export const HOME_LOAN_OFFERS: LoanOffer[] = [
    { id: 101, title: 'SBI Home Loan', description: 'Low interest rates and processing fees.', imageUrl: 'https://images.unsplash.com/photo-1600585152220-406b9bce83da?q=80&w=400', applyLink: '#', category: 'Bank Offer' },
    { id: 102, title: 'HDFC Home Loan', description: 'Quick approvals and flexible repayment options.', imageUrl: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=400', applyLink: '#', category: 'Featured' },
    { id: 103, title: 'ICICI Bank Home Loan', description: 'Digital sanction and competitive interest rates.', imageUrl: 'https://images.unsplash.com/photo-1560518883-ce09059ee41F?q=80&w=400', applyLink: '#', category: 'Bank Offer' },
];

export const PERSONAL_LOAN_OFFERS: LoanOffer[] = [
    { id: 201, title: 'Bajaj Finserv Personal Loan', description: 'Instant approval and disbursal within 24 hours.', imageUrl: 'https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?q=80&w=400', applyLink: '#', category: 'NBFC Offer' },
    { id: 202, title: 'HDFC Bank Personal Loan', description: 'Pre-approved offers for existing customers.', imageUrl: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=400', applyLink: '#', category: 'Bank Offer' },
    { id: 203, title: 'Tata Capital Personal Loan', description: 'Collateral-free loans with flexible tenures.', imageUrl: 'https://images.unsplash.com/photo-1517048676732-d65bc937f952?q=80&w=400', applyLink: '#', category: 'NBFC Offer' },
];

export const BALANCE_TRANSFER_OFFERS: LoanOffer[] = [
    { id: 301, title: 'ICICI Bank Balance Transfer', description: 'Lower your EMI by transferring your loan.', imageUrl: 'https://images.unsplash.com/photo-1560518883-ce09059ee41F?q=80&w=400', applyLink: '#', category: 'Save Money' },
    { id: 302, title: 'Axis Bank Balance Transfer', description: 'Get a top-up loan along with your balance transfer.', imageUrl: 'https://images.unsplash.com/photo-1590650516494-2c3321949516?q=80&w=400', applyLink: '#', category: 'Top-up Offer' },
    { id: 303, title: 'Kotak Mahindra Balance Transfer', description: 'Seamless process with minimal documentation.', imageUrl: 'https://images.unsplash.com/photo-1624953587687-e27127a6c1e8?q=80&w=400', applyLink: '#', category: 'Easy Process' },
];
