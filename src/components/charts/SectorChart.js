'use client';
import { Doughnut } from 'react-chartjs-2';
import { chartOptions, chartPalette } from './ChartSetup';

export default function SectorChart({ data, loading }) {
  if (loading || !data?.sectors) {
    return <div className="skeleton" style={{ height: '100%', minHeight: 280 }} />;
  }

  const chartData = {
    labels: data.sectors.map((s) => s._id),
    datasets: [
      {
        data: data.sectors.map((s) => s.count),
        backgroundColor: chartPalette,
        borderWidth: 0,
        hoverOffset: 6,
      },
    ],
  };

  const options = {
    ...chartOptions,
    cutout: '68%',
    plugins: {
      ...chartOptions.plugins,
      legend: {
        position: 'right',
        labels: {
          ...chartOptions.plugins.legend.labels,
          padding: 12,
        },
      },
    },
    scales: {
      x: { display: false },
      y: { display: false },
    },
  };

  return (
    <div style={{ height: '100%', minHeight: 280 }}>
      <Doughnut data={chartData} options={options} />
    </div>
  );
}
