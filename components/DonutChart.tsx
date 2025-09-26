// Fix: Implementing a reusable DonutChart component.
import React from 'react';
import { Doughnut } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { Theme } from '../types';

ChartJS.register(ArcElement, Tooltip, Legend);

interface DonutChartProps {
    labels: string[];
    data: number[];
    theme: Theme;
}

const DonutChart: React.FC<DonutChartProps> = ({ labels, data, theme }) => {
    
    const chartData = {
        labels: labels,
        datasets: [
            {
                label: 'Amount',
                data: data,
                backgroundColor: [
                    '#3b82f6', // brand-primary (blue)
                    '#10b981', // brand-accent (emerald)
                    '#ef4444', // red-500
                    '#f97316', // orange-500
                ],
                borderColor: theme === 'dark' ? '#111827' : '#f9fafb', // brand-dark or brand-light
                borderWidth: 2,
            },
        ],
    };

    const options = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                position: 'bottom' as const,
                 labels: {
                    color: theme === 'dark' ? '#d1d5db' : '#374151', // gray-300 or gray-700
                    font: {
                        family: 'Inter, sans-serif'
                    }
                }
            },
            tooltip: {
                callbacks: {
                    label: function(context: any) {
                        let label = context.dataset.label || '';
                        if (label) {
                            label += ': ';
                        }
                        if (context.parsed !== null) {
                            label += new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', minimumFractionDigits: 0 }).format(context.parsed);
                        }
                        return label;
                    }
                }
            }
        },
        cutout: '60%',
    };

    return (
        <div className="relative w-full h-64 md:h-72">
            <Doughnut data={chartData} options={options} />
        </div>
    );
};

export default DonutChart;