'use client';
import { Bar } from 'react-chartjs-2';
import { chartOptions } from './ChartSetup';

export default function StartYearChart({ data, loading }) {
  if (loading || !data?.labels?.length) {
    return <div className="skeleton" style={{ height: '100%', minHeight: 280 }} />;
  }

  const chartData = {
    labels: data.labels,
    datasets: [
      {
        label: 'Avg Intensity',
        data: data.intensityValues,
        backgroundColor: 'rgba(37, 99, 235, 0.75)',
        borderRadius: 4,
        borderSkipped: false,
      },
      {
        label: 'Avg Relevance',
        data: data.relevanceValues,
        backgroundColor: 'rgba(217, 119, 6, 0.75)',
        borderRadius: 4,
        borderSkipped: false,
      },
    ],
  };

  return (
    <div style={{ height: '100%', minHeight: 280 }}>
      <Bar data={chartData} options={chartOptions} />
    </div>
  );
}
