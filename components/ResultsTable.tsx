import React from 'react';
import { AmortizationData } from '../types';

interface ResultsTableProps {
    data: AmortizationData[];
}

const ResultsTable: React.FC<ResultsTableProps> = ({ data }) => {
    if (!data || data.length === 0) {
        return <p className="text-center text-gray-500">No data to display.</p>;
    }

    const headers = [
        "Month",
        "Principal (A)",
        "Interest (B)",
        "EMI (A + B)",
        "Balance",
        "Loan Paid",
    ];

    return (
        <div className="overflow-x-auto relative shadow-md sm:rounded-lg">
            <div className="max-h-96 overflow-y-auto">
                <table className="w-full text-sm text-left text-gray-500 dark:text-gray-400">
                    <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400 sticky top-0">
                        <tr>
                            {headers.map(header => (
                                <th key={header} scope="col" className="py-3 px-6">
                                    {header}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {data.map((row) => (
                            <tr key={row.month} className="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
                                <td className="py-4 px-6">{row.month}</td>
                                <td className="py-4 px-6">₹{row.principal}</td>
                                <td className="py-4 px-6">₹{row.interest}</td>
                                <td className="py-4 px-6">₹{row.totalPayment}</td>
                                <td className="py-4 px-6">₹{row.balance}</td>
                                <td className="py-4 px-6">{row.loanPaidToDate}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default ResultsTable;
