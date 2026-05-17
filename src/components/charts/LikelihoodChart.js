'use client';
import { Line } from 'react-chartjs-2';
import { chartOptions } from './ChartSetup';

export default function LikelihoodChart({ data, loading }) {
  if (loading || !data?.labels?.length) {
    return <div className="skeleton" style={{ height: '100%', minHeight: 280 }} />;
  }

  const chartData = {
    labels: data.labels,
    datasets: [
      {
        label: 'Average Likelihood',
        data: data.values,
        borderColor: '#7c3aed',
        backgroundColor: 'rgba(124, 58, 237, 0.08)',
        borderWidth: 2,
        fill: true,
        tension: 0.35,
        pointBackgroundColor: '#7c3aed',
        pointBorderColor: '#161b26',
        pointBorderWidth: 2,
        pointRadius: 3,
      },
    ],
  };

  return (
    <div style={{ height: '100%', minHeight: 280 }}>
      <Line data={chartData} options={chartOptions} />
    </div>
  );
}
