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
        color: '#9aa3b5',
        font: chartFont,
        boxWidth: 10,
        boxHeight: 10,
        padding: 16,
        usePointStyle: true,
      },
    },
    tooltip: {
      backgroundColor: '#222a3b',
      titleColor: '#f1f3f7',
      bodyColor: '#9aa3b5',
      borderColor: '#2a3347',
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
        color: 'rgba(42, 51, 71, 0.6)',
        drawTicks: false,
      },
      ticks: {
        color: '#6b7289',
        font: chartFont,
        padding: 8,
      },
    },
    y: {
      border: { display: false },
      grid: {
        color: 'rgba(42, 51, 71, 0.6)',
        drawTicks: false,
      },
      ticks: {
        color: '#6b7289',
        font: chartFont,
        padding: 8,
      },
    },
  },
};
