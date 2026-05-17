'use client';
import { Line } from 'react-chartjs-2';
import { chartOptions } from './ChartSetup';

export default function IntensityChart({ data, loading }) {
  if (loading || !data?.labels) {
    return <div className="skeleton" style={{ height: '100%', minHeight: 280 }} />;
  }

  const chartData = {
    labels: data.labels,
    datasets: [
      {
        label: 'Average Intensity',
        data: data.values,
        borderColor: '#2563eb',
        backgroundColor: 'rgba(37, 99, 235, 0.08)',
        borderWidth: 2,
        fill: true,
        tension: 0.35,
        pointBackgroundColor: '#2563eb',
        pointBorderColor: '#161b26',
        pointBorderWidth: 2,
        pointRadius: 3,
        pointHoverRadius: 5,
      },
    ],
  };

  return (
    <div style={{ height: '100%', minHeight: 280 }}>
      <Line data={chartData} options={chartOptions} />
    </div>
  );
}
