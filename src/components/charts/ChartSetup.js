'use client';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  Filler,
  BubbleController,
} from 'chart.js';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  BubbleController,
  Title,
  Tooltip,
  Legend,
  Filler
);

const chartFont = {
  family: "'Inter', system-ui, sans-serif",
  size: 11,
};

export const chartPalette = [
  '#2563eb',
  '#7c3aed',
  '#059669',
  '#d97706',
  '#dc2626',
  '#0284c7',
  '#db2777',
  '#0d9488',
  '#ea580c',
  '#64748b',
];

export const chartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  interaction: {
    mode: 'index',
    intersect: false,
  },
  plugins: {
    legend: {
      labels: {
        color: '#64748b', // Slate-500, visible and elegant in both themes
        font: chartFont,
        boxWidth: 10,
        boxHeight: 10,
        padding: 16,
        usePointStyle: true,
      },
    },
    tooltip: {
      backgroundColor: '#0f172a', // High-contrast premium dark tooltip
      titleColor: '#f8fafc',
      bodyColor: '#94a3b8',
      borderColor: '#334155',
      borderWidth: 1,
      padding: 12,
      cornerRadius: 6,
      titleFont: { ...chartFont, weight: '600', size: 12 },
      bodyFont: chartFont,
    },
  },
  scales: {
    x: {
      border: { display: false },
      grid: {
        color: 'rgba(100, 116, 139, 0.12)', // Subtle adaptive grid lines
        drawTicks: false,
      },
      ticks: {
        color: '#64748b', // Elegant slate ticks text
        font: chartFont,
        padding: 8,
      },
    },
    y: {
      border: { display: false },
      grid: {
        color: 'rgba(100, 116, 139, 0.12)', // Subtle adaptive grid lines
        drawTicks: false,
      },
      ticks: {
        color: '#64748b', // Elegant slate ticks text
        font: chartFont,
        padding: 8,
      },
    },
  },
};
