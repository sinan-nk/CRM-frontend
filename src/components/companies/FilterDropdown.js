// src/components/companies/FilterDropdown.js
import React from "react";
import { useState, useRef, useEffect } from 'react';

const FilterDropdown = ({ label, value, options, onChange }) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef();

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="dropdown w-100" ref={dropdownRef}>
      <button
        className="btn btn-light border text-secondary btn-sm w-100 text-start"
        type="button"
        onClick={() => setIsOpen(!isOpen)}
      >
        {value || label}
      </button>
      {isOpen && (
        <ul className="dropdown-menu show w-100">
          <li>
            <button className="dropdown-item" onClick={() => { onChange(""); setIsOpen(false); }}>
              All {label}
            </button>
          </li>
          <li><hr className="dropdown-divider" /></li>
          {options.map((option, index) => (
            <li key={index}>
              <button className="dropdown-item" onClick={() => { onChange(option); setIsOpen(false); }}>
                {option}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default FilterDropdown;
