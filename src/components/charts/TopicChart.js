'use client';
import { Bar } from 'react-chartjs-2';
import { chartOptions } from './ChartSetup';

export default function TopicChart({ data, loading }) {
  if (loading || !data?.labels) {
    return <div className="skeleton" style={{ height: '100%', minHeight: 280 }} />;
  }

  const chartData = {
    labels: data.labels,
    datasets: [
      {
        label: 'Relevance',
        data: data.relevanceValues,
        backgroundColor: 'rgba(124, 58, 237, 0.85)',
        borderColor: '#7c3aed',
        borderWidth: 0,
        borderRadius: 4,
        borderSkipped: false,
      },
    ],
  };

  const options = {
    ...chartOptions,
    scales: {
      ...chartOptions.scales,
      x: {
        ...chartOptions.scales.x,
        ticks: {
          ...chartOptions.scales.x.ticks,
          maxRotation: 40,
          minRotation: 40,
        },
      },
    },
  };

  return (
    <div style={{ height: '100%', minHeight: 280 }}>
      <Bar data={chartData} options={options} />
    </div>
  );
}
