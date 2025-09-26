import React from 'react';

interface HealthScoreGaugeProps {
    score: number; // A value between 0 and 100
}

const HealthScoreGauge: React.FC<HealthScoreGaugeProps> = ({ score }) => {
    const clampedScore = Math.max(0, Math.min(100, score));
    
    const getScoreColor = () => {
        if (clampedScore < 40) return '#ef4444'; // red-500
        if (clampedScore < 70) return '#f97316'; // orange-500
        return '#10b981'; // brand-accent (emerald)
    };
    
    const color = getScoreColor();
    
    const radius = 45;
    const circumference = Math.PI * radius; // Semi-circle circumference
    const offset = circumference - (clampedScore / 100) * circumference;

    const describeArc = (x: number, y: number, radius: number, startAngle: number, endAngle: number) => {
        const startRad = (startAngle * Math.PI) / 180;
        const endRad = (endAngle * Math.PI) / 180;
        const start = {
            x: x + radius * Math.cos(startRad),
            y: y + radius * Math.sin(startRad)
        };
        const end = {
            x: x + radius * Math.cos(endRad),
            y: y + radius * Math.sin(endRad)
        };
        const largeArcFlag = endAngle - startAngle <= 180 ? "0" : "1";
        const d = [
            "M", start.x, start.y,
            "A", radius, radius, 0, largeArcFlag, 1, end.x, end.y
        ].join(" ");
        return d;
    }

    return (
        <div className="relative w-40 h-24">
            <svg className="w-full h-full" viewBox="0 0 100 55">
                {/* Background track */}
                <path
                    d={describeArc(50, 50, radius, 180, 360)}
                    fill="none"
                    stroke="currentColor"
                    className="text-gray-200 dark:text-gray-700"
                    strokeWidth="10"
                />
                {/* Foreground score arc */}
                <path
                    d={describeArc(50, 50, radius, 180, 360)}
                    fill="none"
                    stroke={color}
                    strokeWidth="10"
                    strokeLinecap="round"
                    style={{
                        strokeDasharray: `${circumference}, ${circumference}`,
                        strokeDashoffset: offset,
                        transition: 'stroke-dashoffset 0.5s ease-in-out',
                    }}
                />
            </svg>
            <div className="absolute bottom-0 left-0 right-0 flex flex-col items-center justify-center">
                <span className="text-3xl font-bold" style={{ color: color }}>
                    {clampedScore}
                </span>
                <span className="text-sm text-gray-500 dark:text-gray-400 -mt-1">Score</span>
            </div>
        </div>
    );
};

export default HealthScoreGauge;