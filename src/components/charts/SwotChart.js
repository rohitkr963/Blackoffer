'use client';
import { Doughnut } from 'react-chartjs-2';
import { chartOptions } from './ChartSetup';

const swotColors = {
  Strengths: '#2563eb',
  Weaknesses: '#d97706',
  Opportunities: '#059669',
  Threats: '#dc2626',
};

export default function SwotChart({ data, loading }) {
  if (loading || !data?.labels?.length) {
    return <div className="skeleton" style={{ height: '100%', minHeight: 280 }} />;
  }

  const chartData = {
    labels: data.labels,
    datasets: [
      {
        data: data.values,
        backgroundColor: data.labels.map((label) => swotColors[label] || '#64748b'),
        borderWidth: 0,
        hoverOffset: 6,
      },
    ],
  };

  const options = {
    ...chartOptions,
    cutout: '62%',
    plugins: {
      ...chartOptions.plugins,
      legend: {
        position: 'bottom',
        labels: { ...chartOptions.plugins.legend.labels, padding: 14 },
      },
    },
    scales: { x: { display: false }, y: { display: false } },
  };

  return (
    <div style={{ height: '100%', minHeight: 280 }}>
      <Doughnut data={chartData} options={options} />
    </div>
  );
}
