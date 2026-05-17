'use client';
import { useState, useRef, useEffect } from 'react';
import { ChevronDown, Search, Check, X } from 'lucide-react';
import './CustomSelect.css';

export default function CustomSelect({
  label,
  value,
  onChange,
  options = [],
  placeholder = 'Select...',
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [openUpwards, setOpenUpwards] = useState(false);
  const containerRef = useRef(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Reset search query when dropdown opens/closes
  useEffect(() => {
    if (!isOpen) {
      setSearchQuery('');
    }
  }, [isOpen]);

  // Dynamic positioning depending on remaining viewport height
  useEffect(() => {
    if (isOpen && containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      const spaceBelow = window.innerHeight - rect.bottom;
      // If remaining space below is less than 260px, open upwards
      setOpenUpwards(spaceBelow < 260);
    }
  }, [isOpen]);

  const handleSelect = (val) => {
    onChange(val);
    setIsOpen(false);
  };

  const handleClear = (e) => {
    e.stopPropagation();
    onChange('');
    setIsOpen(false);
  };

  // Filter options based on search query
  const filteredOptions = options.filter((opt) =>
    opt?.toString().toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="custom-select-container" ref={containerRef}>
      <button
        type="button"
        className={`custom-select-trigger ${isOpen ? 'active' : ''} ${value ? 'has-value' : ''}`}
        onClick={() => setIsOpen(!isOpen)}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
      >
        <span className="trigger-text">{value || placeholder}</span>
        <span className="trigger-actions">
          {value && (
            <span
              className="clear-icon"
              onClick={handleClear}
              role="button"
              tabIndex={0}
              aria-label="Clear selection"
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') handleClear(e);
              }}
            >
              <X size={13} />
            </span>
          )}
          <ChevronDown size={14} className={`chevron ${isOpen ? 'open' : ''}`} />
        </span>
      </button>

      {isOpen && (
        <div className={`custom-select-dropdown ${openUpwards ? 'open-up' : ''}`} role="listbox">
          {options.length > 8 && (
            <div className="dropdown-search-wrapper">
              <Search size={13} className="search-icon" />
              <input
                type="text"
                className="dropdown-search-input"
                placeholder="Search..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onClick={(e) => e.stopPropagation()}
                autoFocus
              />
            </div>
          )}

          <ul className="dropdown-options-list">
            <li
              className={`dropdown-option-item ${!value ? 'selected' : ''}`}
              onClick={() => handleSelect('')}
              role="option"
              aria-selected={!value}
            >
              <span className="option-label">{placeholder}</span>
              {!value && <Check size={13} className="check-icon" />}
            </li>

            {filteredOptions.length > 0 ? (
              filteredOptions.map((opt) => (
                <li
                  key={opt}
                  className={`dropdown-option-item ${value === opt ? 'selected' : ''}`}
                  onClick={() => handleSelect(opt)}
                  role="option"
                  aria-selected={value === opt}
                >
                  <span className="option-label">{opt}</span>
                  {value === opt && <Check size={13} className="check-icon" />}
                </li>
              ))
            ) : (
              <li className="no-options-found">No matches found</li>
            )}
          </ul>
        </div>
      )}
    </div>
  );
}
