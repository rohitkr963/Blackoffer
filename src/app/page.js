'use client';

import { useState, useEffect, useCallback, useMemo } from 'react';
import {
  Activity,
  Target,
  Zap,
  Globe,
  Sparkles,
  Download,
  X,
  Database,
} from 'lucide-react';
import Sidebar from '@/components/Sidebar';
import Navbar from '@/components/Navbar';
import IntensityChart from '@/components/charts/IntensityChart';
import LikelihoodChart from '@/components/charts/LikelihoodChart';
import StartYearChart from '@/components/charts/StartYearChart';
import TopicChart from '@/components/charts/TopicChart';
import SectorChart from '@/components/charts/SectorChart';
import RegionChart from '@/components/charts/RegionChart';
import CityChart from '@/components/charts/CityChart';
import SwotChart from '@/components/charts/SwotChart';
import BubbleChart from '@/components/charts/BubbleChart';
import D3Map from '@/components/charts/D3Map';
import './dashboard.css';

const FILTER_LABELS = {
  end_year: 'End Year',
  start_year: 'Start Year',
  topic: 'Topic',
  sector: 'Sector',
  pestle: 'PEST',
  swot: 'SWOT',
  source: 'Source',
  region: 'Region',
  country: 'Country',
  city: 'City',
};

export default function Dashboard() {
  const [isMobileOpen, setMobileOpen] = useState(false);
  const [filters, setFilters] = useState({});
  const [activeFilters, setActiveFilters] = useState({});
  const [searchQuery, setSearchQuery] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [refreshKey, setRefreshKey] = useState(0);

  const [theme, setTheme] = useState('dark');

  useEffect(() => {
    const savedTheme = localStorage.getItem('dashboard-theme') || 'dark';
    setTheme(savedTheme);
    if (savedTheme === 'light') {
      document.documentElement.classList.add('light-theme');
    } else {
      document.documentElement.classList.remove('light-theme');
    }
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(nextTheme);
    localStorage.setItem('dashboard-theme', nextTheme);
    if (nextTheme === 'light') {
      document.documentElement.classList.add('light-theme');
    } else {
      document.documentElement.classList.remove('light-theme');
    }
  };

  const [kpis, setKpis] = useState(null);
  const [insights, setInsights] = useState([]);
  const [intensityData, setIntensityData] = useState(null);
  const [likelihoodData, setLikelihoodData] = useState(null);
  const [startYearData, setStartYearData] = useState(null);
  const [topicsData, setTopicsData] = useState(null);
  const [distributionData, setDistributionData] = useState(null);
  const [regionData, setRegionData] = useState(null);
  const [cityData, setCityData] = useState(null);
  const [swotData, setSwotData] = useState(null);

  useEffect(() => {
    fetch('/api/filters')
      .then((res) => res.json())
      .then((data) => setFilters(data))
      .catch((err) => console.error('Error fetching filters:', err));
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedSearch(searchQuery), 400);
    return () => clearTimeout(timer);
  }, [searchQuery]);

  const queryString = useMemo(() => {
    const params = new URLSearchParams();
    Object.entries(activeFilters).forEach(([key, value]) => {
      if (value) params.append(key, value);
    });
    if (debouncedSearch.trim()) params.append('q', debouncedSearch.trim());
    const qs = params.toString();
    return qs ? `?${qs}` : '';
  }, [activeFilters, debouncedSearch]);

  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const [
        kpiRes,
        insightRes,
        intensityRes,
        likelihoodRes,
        startYearRes,
        topicsRes,
        distRes,
        regionRes,
        cityRes,
        swotRes,
      ] = await Promise.all([
        fetch(`/api/dashboard/kpis${queryString}`),
        fetch(`/api/dashboard/insights${queryString}`),
        fetch(`/api/analytics/intensity${queryString}`),
        fetch(`/api/analytics/likelihood${queryString}`),
        fetch(`/api/analytics/start-year${queryString}`),
        fetch(`/api/analytics/topics${queryString}`),
        fetch(`/api/analytics/distribution${queryString}`),
        fetch(`/api/analytics/regions${queryString}`),
        fetch(`/api/analytics/cities${queryString}`),
        fetch(`/api/analytics/swot${queryString}`),
      ]);

      const [
        kpiData,
        insightData,
        intensity,
        likelihood,
        startYear,
        topics,
        dist,
        region,
        city,
        swot,
      ] = await Promise.all([
        kpiRes.json(),
        insightRes.json(),
        intensityRes.json(),
        likelihoodRes.json(),
        startYearRes.json(),
        topicsRes.json(),
        distRes.json(),
        regionRes.json(),
        cityRes.json(),
        swotRes.json(),
      ]);

      setKpis(kpiData);
      setInsights(insightData.insights || []);
      setIntensityData(intensity);
      setLikelihoodData(likelihood);
      setStartYearData(startYear);
      setTopicsData(topics);
      setDistributionData(dist);
      setRegionData(region);
      setCityData(city);
      setSwotData(swot);
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  }, [queryString]);

  useEffect(() => {
    const timer = setTimeout(fetchData, 200);
    return () => clearTimeout(timer);
  }, [fetchData, refreshKey]);

  const handleRefresh = () => setRefreshKey((k) => k + 1);

  const handleExport = () => {
    window.open(`/api/export${queryString}`, '_blank');
  };

  const removeFilter = (key) => {
    setActiveFilters((prev) => {
      const next = { ...prev };
      delete next[key];
      return next;
    });
  };

  const activeFilterEntries = Object.entries(activeFilters).filter(([, v]) => v);

  const kpiCards = [
    {
      label: 'Total Records',
      value: kpis?.totalRecords?.toLocaleString(),
      icon: Database,
      tone: 'blue',
      footer: 'Matching current filters',
    },
    {
      label: 'Avg Intensity',
      value: kpis?.avgIntensity,
      icon: Activity,
      tone: 'blue',
      footer: 'Across filtered records',
    },
    {
      label: 'Avg Relevance',
      value: kpis?.avgRelevance,
      icon: Target,
      tone: 'green',
      footer: 'Topic alignment score',
    },
    {
      label: 'Avg Likelihood',
      value: kpis?.avgLikelihood,
      icon: Zap,
      tone: 'violet',
      footer: 'Probability indicator',
    },
    {
      label: 'Top Region',
      value: kpis?.topRegion,
      icon: Globe,
      tone: 'amber',
      footer: 'Highest record volume',
      compact: true,
    },
  ];

  return (
    <>
      <Sidebar
        filters={filters}
        activeFilters={activeFilters}
        setActiveFilters={setActiveFilters}
        isMobileOpen={isMobileOpen}
        setMobileOpen={setMobileOpen}
      />

      <main className="main-content">
        <Navbar
          setMobileOpen={setMobileOpen}
          loading={loading}
          onRefresh={handleRefresh}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          insights={insights}
          theme={theme}
          onToggleTheme={toggleTheme}
        />

        <div className="main-scroll">
          <header className="page-header">
            <div className="page-header-text">
              <span className="badge">Executive</span>
              <h1>Overview</h1>
              <p>
                Interactive analytics across intensity, likelihood, relevance, year,
                geography, topics, PEST, and SWOT dimensions.
              </p>
            </div>
            <div className="page-header-actions">
              <button type="button" className="btn btn-ghost" onClick={handleExport}>
                <Download size={14} />
                Export CSV
              </button>
            </div>
          </header>

          {activeFilterEntries.length > 0 && (
            <div className="active-filters" role="list" aria-label="Active filters">
              {activeFilterEntries.map(([key, value]) => (
                <span key={key} className="chip" role="listitem">
                  {FILTER_LABELS[key] || key}: {value}
                  <button
                    type="button"
                    onClick={() => removeFilter(key)}
                    aria-label={`Remove ${FILTER_LABELS[key]} filter`}
                  >
                    <X size={12} />
                  </button>
                </span>
              ))}
            </div>
          )}

          {debouncedSearch && (
            <p className="search-hint">
              Showing results matching &ldquo;{debouncedSearch}&rdquo;
            </p>
          )}

          <section className="kpi-grid kpi-grid-five" aria-label="Key metrics">
            {kpiCards.map(({ label, value, icon: Icon, tone, footer, compact }) => (
              <article key={label} className="kpi-card panel">
                <div className="kpi-card-header">
                  <span className="kpi-label">{label}</span>
                  <span className={`kpi-icon-wrap ${tone}`}>
                    <Icon size={18} />
                  </span>
                </div>
                <p className={`kpi-value${compact ? ' compact' : ''}`}>
                  {loading ? '—' : value ?? '—'}
                </p>
                <p className="kpi-footer">{footer}</p>
              </article>
            ))}
          </section>

          <aside className="insight-banner" aria-live="polite">
            <div className="insight-icon-wrap">
              <Sparkles size={18} />
            </div>
            <div className="insight-content">
              <p className="insight-label">Key insight</p>
              <p className="insight-text">
                {loading
                  ? 'Analyzing patterns across your selected filters…'
                  : insights.join(' ')}
              </p>
            </div>
          </aside>

          <section className="charts-section">
            <div className="section-heading">
              <h2>Time &amp; metrics</h2>
            </div>
            <div className="charts-grid">
              <article className="chart-card panel wide">
                <header className="chart-card-header">
                  <div className="chart-card-title">
                    <h3>Intensity by End Year</h3>
                    <p>Average intensity over ending years</p>
                  </div>
                </header>
                <div className="chart-card-body">
                  <div className="chart-container">
                    <IntensityChart data={intensityData} loading={loading} />
                  </div>
                </div>
              </article>

              <article className="chart-card panel">
                <header className="chart-card-header">
                  <div className="chart-card-title">
                    <h3>Likelihood by End Year</h3>
                    <p>Average likelihood trend</p>
                  </div>
                </header>
                <div className="chart-card-body">
                  <div className="chart-container">
                    <LikelihoodChart data={likelihoodData} loading={loading} />
                  </div>
                </div>
              </article>

              <article className="chart-card panel wide">
                <header className="chart-card-header">
                  <div className="chart-card-title">
                    <h3>Metrics by Start Year</h3>
                    <p>Intensity and relevance from start year</p>
                  </div>
                </header>
                <div className="chart-card-body">
                  <div className="chart-container">
                    <StartYearChart data={startYearData} loading={loading} />
                  </div>
                </div>
              </article>

              <article className="chart-card panel">
                <header className="chart-card-header">
                  <div className="chart-card-title">
                    <h3>SWOT Distribution</h3>
                    <p>Derived SWOT quadrant breakdown</p>
                  </div>
                </header>
                <div className="chart-card-body">
                  <div className="chart-container">
                    <SwotChart data={swotData} loading={loading} />
                  </div>
                </div>
              </article>
            </div>
          </section>

          <section className="charts-section">
            <div className="section-heading">
              <h2>Geography &amp; sectors</h2>
            </div>
            <div className="charts-grid">
              <article className="chart-card panel">
                <header className="chart-card-header">
                  <div className="chart-card-title">
                    <h3>Region Analysis</h3>
                    <p>Avg intensity by region</p>
                  </div>
                </header>
                <div className="chart-card-body">
                  <div className="chart-container">
                    <RegionChart data={regionData} loading={loading} />
                  </div>
                </div>
              </article>

              <article className="chart-card panel">
                <header className="chart-card-header">
                  <div className="chart-card-title">
                    <h3>City Analysis</h3>
                    <p>Top cities by relevance</p>
                  </div>
                </header>
                <div className="chart-card-body">
                  <div className="chart-container">
                    <CityChart data={cityData} loading={loading} />
                  </div>
                </div>
              </article>

              <article className="chart-card panel">
                <header className="chart-card-header">
                  <div className="chart-card-title">
                    <h3>Sector Distribution</h3>
                    <p>Record count by sector</p>
                  </div>
                </header>
                <div className="chart-card-body">
                  <div className="chart-container">
                    <SectorChart data={distributionData} loading={loading} />
                  </div>
                </div>
              </article>
            </div>
          </section>

          <section className="charts-section">
            <div className="section-heading">
              <h2>Topics &amp; correlations</h2>
            </div>
            <div className="charts-grid">
              <article className="chart-card panel wide">
                <header className="chart-card-header">
                  <div className="chart-card-title">
                    <h3>Top Topics by Relevance</h3>
                    <p>Average relevance per topic</p>
                  </div>
                </header>
                <div className="chart-card-body">
                  <div className="chart-container">
                    <TopicChart data={topicsData} loading={loading} />
                  </div>
                </div>
              </article>

              <article className="chart-card panel">
                <header className="chart-card-header">
                  <div className="chart-card-title">
                    <h3>Country Coverage</h3>
                    <p>Intensity density by country (D3)</p>
                  </div>
                </header>
                <div className="chart-card-body">
                  <div className="chart-container">
                    <D3Map data={distributionData} loading={loading} />
                  </div>
                </div>
              </article>

              <article className="chart-card panel full">
                <header className="chart-card-header">
                  <div className="chart-card-title">
                    <h3>Intensity × Likelihood × Relevance</h3>
                    <p>Bubble size represents intensity</p>
                  </div>
                </header>
                <div className="chart-card-body">
                  <div className="chart-container">
                    <BubbleChart data={distributionData} loading={loading} />
                  </div>
                </div>
              </article>
            </div>
          </section>
        </div>
      </main>
    </>
  );
}
