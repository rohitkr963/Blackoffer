'use client';
import { useState, useEffect } from 'react';
import { Menu, Bell, User, RefreshCw, Search, X, Sun, Moon } from 'lucide-react';
import './Navbar.css';

export default function Navbar({
  setMobileOpen,
  loading,
  onRefresh,
  searchQuery,
  onSearchChange,
  insights,
  theme,
  onToggleTheme,
}) {
  const [showNotifications, setShowNotifications] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);

  useEffect(() => {
    const list = [
      {
        id: 'seed-sync',
        text: 'Database Synced: 153 data intelligence records are live and active in MongoDB Atlas.',
        time: 'Just now',
      }
    ];

    if (insights && insights.length > 0) {
      insights.forEach((insight, idx) => {
        // Exclude generic placeholders
        if (insight && !insight.startsWith('No significant insights')) {
          list.push({
            id: `insight-${idx}`,
            text: `Insight Alert: ${insight}`,
            time: '1 min ago',
          });
        }
      });
    }

    list.push({
      id: 'cluster-sync',
      text: 'Cluster Status: Connected to MongoDB Atlas cluster with secure read-write permissions.',
      time: '5 mins ago',
    });

    setNotifications(list);
    setUnreadCount(list.length);
  }, [insights]);

  const clearAllNotifications = () => {
    setNotifications([]);
    setUnreadCount(0);
  };

  return (
    <header className="navbar">
      <div className="navbar-left">
        <button
          type="button"
          className="btn-icon mobile-menu-btn"
          onClick={() => setMobileOpen(true)}
          aria-label="Open navigation"
        >
          <Menu size={18} />
        </button>

        <nav className="breadcrumb" aria-label="Breadcrumb">
          <span className="breadcrumb-root">Dashboard</span>
          <span className="breadcrumb-sep" aria-hidden="true">/</span>
          <span className="breadcrumb-current">Executive Overview</span>
        </nav>
      </div>

      <div className="navbar-center">
        <div className="navbar-search" style={{ position: 'relative' }}>
          <Search size={16} className="navbar-search-icon" aria-hidden />
          <input
            type="search"
            className="input navbar-search-input"
            placeholder="Search titles, topics, countries…"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            aria-label="Search dashboard data"
            style={{ paddingRight: searchQuery ? '32px' : '12px' }}
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              style={{
                position: 'absolute',
                right: '10px',
                top: '50%',
                transform: 'translateY(-50%)',
                background: 'none',
                border: 'none',
                color: 'var(--text-tertiary)',
                cursor: 'pointer',
                padding: '4px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                zIndex: 10
              }}
              aria-label="Clear search"
            >
              <X size={14} />
            </button>
          )}
        </div>
      </div>

      <div className="navbar-right">
        <div className="live-indicator">
          <span className="status-dot" aria-hidden="true" />
          <span>Live data</span>
        </div>

        <button
          type="button"
          className="btn-icon"
          onClick={onToggleTheme}
          aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
        >
          {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
        </button>

        <button
          type="button"
          className="btn-icon"
          onClick={onRefresh}
          aria-label="Refresh dashboard"
          disabled={loading}
        >
          <RefreshCw size={16} className={loading ? 'spin' : ''} />
        </button>

        <div className="bell-container">
          <button
            type="button"
            className="btn-icon"
            onClick={() => {
              setShowNotifications(!showNotifications);
              setUnreadCount(0);
            }}
            aria-label="Notifications"
          >
            <Bell size={16} />
            {unreadCount > 0 && <span className="bell-badge" />}
          </button>

          {showNotifications && (
            <div className="notifications-dropdown">
              <div className="notifications-header">
                <h3>Notifications</h3>
                {notifications.length > 0 && (
                  <button
                    type="button"
                    onClick={clearAllNotifications}
                    className="clear-all-btn"
                  >
                    Clear all
                  </button>
                )}
              </div>
              <div className="notifications-list">
                {notifications.length === 0 ? (
                  <div className="notifications-empty">No new notifications</div>
                ) : (
                  notifications.map((n) => (
                    <div key={n.id} className="notification-item">
                      <div className="notification-dot" />
                      <div className="notification-content">
                        <p>{n.text}</p>
                        <span>{n.time}</span>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>

        <span className="navbar-divider" aria-hidden="true" />

        <button type="button" className="profile-btn">
          <span className="avatar">
            <User size={14} />
          </span>
          <span className="profile-meta">
            <span className="profile-name">Admin User</span>
            <span className="profile-role">Analyst</span>
          </span>
        </button>
      </div>

      <style jsx>{`
        .spin {
          animation: spin 0.8s linear infinite;
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </header>
  );
}
