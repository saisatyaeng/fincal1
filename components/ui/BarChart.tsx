// Fix: Implemented a reusable BarChart component.
import React from 'react';
import { Bar } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from 'chart.js';
import { Theme } from '../../types';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

interface BarChartProps {
    labels: string[];
    datasets: { label: string; data: number[]; backgroundColor: string }[];
    theme: Theme;
}

const BarChart: React.FC<BarChartProps> = ({ labels, datasets, theme }) => {
    const options = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                position: 'top' as const,
                labels: {
                    color: theme === 'dark' ? '#d1d5db' : '#374151',
                }
            },
            title: {
                display: true,
                text: 'Investment Growth Comparison',
                color: theme === 'dark' ? '#d1d5db' : '#374151',
                 font: {
                    size: 16
                }
            },
            tooltip: {
                callbacks: {
                    label: function(context: any) {
                        let label = context.dataset.label || '';
                        if (label) {
                            label += ': ';
                        }
                        if (context.parsed.y !== null) {
                             label += new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', minimumFractionDigits: 0 }).format(context.parsed.y);
                        }
                        return label;
                    }
                }
            }
        },
        scales: {
            x: {
                ticks: {
                    color: theme === 'dark' ? '#9ca3af' : '#6b7280',
                },
                grid: {
                     color: theme === 'dark' ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.1)',
                }
            },
            y: {
                ticks: {
                    color: theme === 'dark' ? '#9ca3af' : '#6b7280',
                },
                grid: {
                     color: theme === 'dark' ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.1)',
                }
            }
        }
    };

    const data = {
        labels,
        datasets,
    };

    return (
        <div className="relative h-96">
            <Bar options={options} data={data} />
        </div>
    );
};

export default BarChart;
