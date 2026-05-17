'use client';
import { Bubble } from 'react-chartjs-2';
import { chartOptions } from './ChartSetup';

const sectorColors = {
  Energy: '#2563eb',
  Environment: '#059669',
  'Financial services': '#d97706',
  Government: '#dc2626',
  default: '#64748b',
};

export default function BubbleChart({ data, loading }) {
  if (loading || !data?.bubbleData?.length) {
    return <div className="skeleton" style={{ height: '100%', minHeight: 280 }} />;
  }

  const chartData = {
    datasets: [
      {
        label: 'Records',
        data: data.bubbleData.map((point) => ({
          x: point.x,
          y: point.y,
          r: Math.min(Math.max(point.r / 8, 4), 22),
          sector: point.sector,
        })),
        backgroundColor: data.bubbleData.map(
          (point) => sectorColors[point.sector] || sectorColors.default
        ),
        borderColor: 'rgba(255,255,255,0.15)',
        borderWidth: 1,
      },
    ],
  };

  const options = {
    ...chartOptions,
    plugins: {
      ...chartOptions.plugins,
      legend: { display: false },
      tooltip: {
        ...chartOptions.plugins.tooltip,
        callbacks: {
          label: (ctx) => {
            const raw = ctx.raw;
            return [
              `Likelihood: ${raw.x}`,
              `Relevance: ${raw.y}`,
              `Intensity: ${Math.round(raw.r * 8)}`,
              raw.sector ? `Sector: ${raw.sector}` : '',
            ].filter(Boolean);
          },
        },
      },
    },
    scales: {
      x: {
        ...chartOptions.scales.x,
        title: { display: true, text: 'Likelihood', color: '#6b7289' },
      },
      y: {
        ...chartOptions.scales.y,
        title: { display: true, text: 'Relevance', color: '#6b7289' },
      },
    },
  };

  return (
    <div style={{ height: '100%', minHeight: 280 }}>
      <Bubble data={chartData} options={options} />
    </div>
  );
}
