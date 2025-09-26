import { FinancialGuide } from '../types';

export const creditCardGuide = `
## What is a Credit Card?

A credit card is a payment card that allows you to buy things on credit. Essentially, the bank pays the merchant on your behalf, and you have to pay the bank back later. If you pay the full amount by the due date, you don't pay any interest. If you don't, the bank charges a high rate of interest on the outstanding balance.

## Key Terms to Understand

*   **Credit Limit:** The maximum amount of money you can spend on your card.
*   **Billing Cycle:** The period (usually one month) for which your credit card statement is generated.
*   **Due Date:** The deadline by which you must pay your credit card bill to avoid interest and late fees.
*   **Annual Fee:** A yearly fee charged by some credit card companies for using their card.
*   **APR (Annual Percentage Rate):** The interest rate charged on your outstanding balance if you don't pay in full.

## Types of Credit Cards in India

1.  **Cashback Cards:** These cards give you a percentage of your spending back as cash. Great for everyday use.
    *   *Example:* SBI Cashback Card, Axis ACE Card.

2.  **Rewards Cards:** Instead of cash, you earn points for your spending. These points can be redeemed for vouchers, merchandise, or other benefits.
    *   *Example:* HDFC Millennia Card, HDFC Regalia Gold.

3.  **Travel Cards:** These cards offer travel-specific benefits like airline miles, complimentary airport lounge access, and discounts on hotel bookings.
    *   *Example:* Axis Vistara Card, HDFC Regalia Gold.

4.  **Shopping Cards:** Co-branded with retailers like Amazon or Flipkart, these cards offer extra rewards when you shop on those platforms.
    *   *Example:* Amazon Pay ICICI Card, Flipkart Axis Card.

## How to Choose the Right Card for You

1.  **Analyze Your Spending:** Where do you spend the most money? Groceries, online shopping, travel, fuel? Choose a card that rewards your biggest spending categories.
2.  **Check the Fees:** Are you willing to pay an annual fee? Many great cards have fees, but they often come with benefits that outweigh the cost. Look for cards with a fee waiver condition if you spend a certain amount.
3.  **Understand the Rewards:** How are rewards calculated? How can you redeem them? Make sure the rewards program is simple and valuable to you.
4.  **Check Your Eligibility:** Lenders check your income and credit score before approving a card. Ensure you meet the basic criteria.

## The Golden Rule of Credit Cards

**Always, always pay your full bill on time.** Credit cards are a powerful financial tool when used responsibly, but they can become a very expensive form of debt if you carry a balance. Treat it like a debit card and only spend what you can afford to pay back in full.
`;

export const financialGuides: FinancialGuide[] = [
    {
        id: 101,
        slug: 'understanding-sip-for-beginners',
        title: "Beginner's Guide to SIPs",
        summary: "Learn the basics of Systematic Investment Plans and how they can help you build wealth.",
        category: 'Investing'
    },
    {
        id: 102,
        slug: 'demystifying-credit-scores',
        title: "Credit Score Essentials",
        summary: "Understand what a credit score is, why it matters, and how to improve it.",
        category: 'Credit'
    },
    {
        id: 103,
        slug: 'fixed-deposits-vs-mutual-funds',
        title: "FDs vs. Mutual Funds",
        summary: "Compare two popular investment options to see which is right for you.",
        category: 'Investing'
    },
    {
        id: 104,
        slug: 'creating-a-budget',
        title: "Creating a Budget That Works",
        summary: "A step-by-step guide to creating and sticking to a personal budget.",
        category: 'Budgeting'
    }
];