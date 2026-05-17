'use client';
import { Filter, X, LayoutDashboard } from 'lucide-react';
import CustomSelect from './CustomSelect';
import './Sidebar.css';

export default function Sidebar({
  filters,
  activeFilters,
  setActiveFilters,
  isMobileOpen,
  setMobileOpen,
}) {
  const handleFilterChange = (key, value) => {
    setActiveFilters((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const activeCount = Object.values(activeFilters).filter(Boolean).length;

  const filterGroups = [
    {
      title: 'Time & Topic',
      items: [
        { key: 'end_year', label: 'End Year' },
        { key: 'start_year', label: 'Start Year' },
        { key: 'topic', label: 'Topic' },
      ],
    },
    {
      title: 'Industry & Analysis',
      items: [
        { key: 'sector', label: 'Sector' },
        { key: 'pestle', label: 'PEST (PESTLE)' },
        { key: 'swot', label: 'SWOT' },
        { key: 'source', label: 'Source' },
      ],
    },
    {
      title: 'Geography',
      items: [
        { key: 'region', label: 'Region' },
        { key: 'country', label: 'Country' },
        { key: 'city', label: 'City' },
      ],
    },
  ];

  return (
    <>
      {isMobileOpen && (
        <div
          className="mobile-overlay"
          onClick={() => setMobileOpen(false)}
          role="presentation"
        />
      )}

      <aside className={`sidebar ${isMobileOpen ? 'open' : ''}`}>
        <div className="sidebar-brand">
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div className="brand-mark">B</div>
            <div className="brand-text">
              <h1>Blackcoffer</h1>
              <span>Intelligence Platform</span>
            </div>
          </div>
          <button
            type="button"
            className="close-btn"
            onClick={() => setMobileOpen(false)}
            aria-label="Close sidebar"
          >
            <X size={18} />
          </button>
        </div>

        <nav className="sidebar-nav" aria-label="Main navigation">
          <p className="nav-label">Overview</p>
          <button type="button" className="nav-item active" aria-current="page">
            <LayoutDashboard size={16} />
            Executive Dashboard
          </button>
        </nav>

        <div className="sidebar-filters">
          <div className="filters-toolbar">
            <h2>
              <Filter size={14} />
              Data Filters
              {activeCount > 0 && (
                <span className="filter-count">{activeCount}</span>
              )}
            </h2>
            {activeCount > 0 && (
              <button
                type="button"
                className="reset-btn"
                onClick={() => setActiveFilters({})}
              >
                Clear all
              </button>
            )}
          </div>

          {filterGroups.map((group) => (
            <div key={group.title} className="filter-accordion">
              <div className="accordion-summary" style={{ cursor: 'default' }}>{group.title}</div>
              <div className="accordion-content">
                {group.items.map((category) => (
                  <div key={category.key} className="filter-group">
                    <label htmlFor={`filter-${category.key}`}>{category.label}</label>
                    <CustomSelect
                      value={activeFilters[category.key] || ''}
                      onChange={(val) => handleFilterChange(category.key, val)}
                      options={filters[category.key] || []}
                      placeholder={`All ${category.label}s`}
                    />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <footer className="sidebar-footer">
          © {new Date().getFullYear()} Blackcoffer Analytics
        </footer>
      </aside>
    </>
  );
}
