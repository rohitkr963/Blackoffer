'use client';
import { Bar } from 'react-chartjs-2';
import { chartOptions } from './ChartSetup';

export default function RegionChart({ data, loading }) {
  if (loading || !data?.labels?.length) {
    return <div className="skeleton" style={{ height: '100%', minHeight: 280 }} />;
  }

  const chartData = {
    labels: data.labels,
    datasets: [
      {
        label: 'Avg Intensity',
        data: data.intensityValues,
        backgroundColor: 'rgba(37, 99, 235, 0.85)',
        borderRadius: 4,
        borderSkipped: false,
      },
    ],
  };

  const options = {
    ...chartOptions,
    indexAxis: 'y',
    scales: {
      ...chartOptions.scales,
      y: { ...chartOptions.scales.y, ticks: { ...chartOptions.scales.y.ticks, autoSkip: false } },
    },
  };

  return (
    <div style={{ height: '100%', minHeight: 280 }}>
      <Bar data={chartData} options={options} />
    </div>
  );
}
