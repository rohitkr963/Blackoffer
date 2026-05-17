'use client';
import { Bar } from 'react-chartjs-2';
import { chartOptions } from './ChartSetup';

export default function CityChart({ data, loading }) {
  if (loading) {
    return <div className="skeleton" style={{ height: '100%', minHeight: 280 }} />;
  }

  if (!data?.labels?.length) {
    return (
      <div 
        style={{ 
          height: '100%', 
          minHeight: 280, 
          display: 'flex', 
          flexDirection: 'column',
          alignItems: 'center', 
          justifyContent: 'center', 
          color: '#8a99ad',
          fontSize: '0.9rem',
          border: '1px dashed rgba(255, 255, 255, 0.1)',
          borderRadius: '12px',
          backgroundColor: 'rgba(255, 255, 255, 0.01)',
          padding: '20px',
          textAlign: 'center',
          gap: '8px'
        }}
      >
        <span style={{ fontSize: '1.5rem' }}>📍</span>
        <div>
          <div style={{ fontWeight: '600', color: '#e2e8f0', marginBottom: '4px' }}>No City Data Available</div>
          <div style={{ fontSize: '0.8rem', opacity: 0.8, maxWidth: '280px', margin: '0 auto', lineHeight: '1.4' }}>
            The provided dataset does not contain city-specific values. All records are classified under &ldquo;Unknown&rdquo;.
          </div>
        </div>
      </div>
    );
  }

  const chartData = {
    labels: data.labels,
    datasets: [
      {
        label: 'Avg Relevance',
        data: data.relevanceValues,
        backgroundColor: 'rgba(5, 150, 105, 0.85)',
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
