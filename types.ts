
export type Theme = 'light' | 'dark';

export interface CalculatorInfo {
    path: string;
    title: string;
    description: string;
}

export interface AmortizationData {
    month: number;
    principal: string;
    interest: string;
    totalPayment: string;
    balance: string;
    loanPaidToDate: string;
}

export interface FaqItem {
    question: string;
    answer: string;
}

export interface BlogPost {
    id: number;
    slug: string;
    title: string;
    summary: string;
    author: string;
    authorImage: string;
    date: string;
    imageUrl: string;
    content: string;
    readingTime?: number;
    callToAction?: {
        text: string;
        link: string;
    };
}

export interface CreditCard {
    id: number;
    name: string;
    issuer: string;
    imageUrl: string;
    features: string[];
    annualFee: string;
    rewardRate: string;
    applyLink: string;
    featured?: boolean;
}

// FIX: Added the missing NewsArticle interface.
export interface NewsArticle {
    id: string;
    title: string;
    summary: string;
    source: string;
    url: string;
    publishedAt: string;
    imageUrl: string;
}

export interface HealthCheckResult {
    score: number;
    feedback: string;
    recommendations: Array<{ text: string; link: string }>;
    savingsAmount: number;
    housingAmount: number;
    essentialsAmount: number;
    discretionaryAmount: number;
}

export interface ChatMessage {
    id: string;
    text: string;
    sender: 'user' | 'bot';
    isTyping?: boolean;
}

export interface GroundingChunk {
    web: {
        uri: string;
        title: string;
    }
}

export interface FinancialGuide {
    id: number;
    slug: string;
    title: string;
    summary: string;
    category: string;
}

export interface CompoundInterestData {
    year: number;
    openingBalance: string;
    invested: string;
    interest: string;
    closingBalance: string;
}

export interface PPFData {
    year: string;
    openingBalance: string;
    invested: string;
    interest: string;
    closingBalance: string;
}

export interface BarChartData {
    labels: string[];
    datasets: {
      label: string;
      data: number[];
      backgroundColor: string;
    }[];
}

export interface LoanPrepaymentResult {
    originalEMI: number;
    originalTotalInterest: number;
    newTotalInterest: number;
    interestSaved: number;
    tenureReducedYears: number;
    tenureReducedMonths: number;
    newTenureMonths: number;
    originalTotalPayment: number;
}

export interface LoanOffer {
    id: number;
    title: string;
    description: string;
    imageUrl: string;
    applyLink: string;
    category: string;
}
