import React from "react";

const FilterDropdown = ({ label, value, options, onChange }) => {

  const getDisplayText = (option) => {
  
    if (typeof option === 'object' && option.label) {
      return option.label;
    }
  
    return option;
  };

  const getOptionValue = (option) => {
   
    if (typeof option === 'object' && option.value) {
      return option.value;
    }
 
    return option;
  };

  const getSelectedLabel = () => {
    if (!value) return label;
    
   
    const selectedOption = options.find(option => {
      const optionValue = getOptionValue(option);
      return optionValue === value;
    });
    
    return selectedOption ? getDisplayText(selectedOption) : value;
  };

  return (
    <div className="dropdown bg-white w-100">
      <button
        className="btn btn-light border text-secondary dropdown-toggle btn-sm w-100 text-start"
        type="button"
        data-bs-toggle="dropdown"
        aria-expanded="false"
      >
        {getSelectedLabel()}
      </button>
      <ul className="dropdown-menu  w-100">
        <li>
          <button className="dropdown-item" onClick={() => onChange("")}>
            All {label}
          </button>
        </li>
        <li><hr className="dropdown-divider" /></li>
        {options.map((option, index) => (
          <li key={index}>
            <button 
              className="dropdown-item" 
              onClick={() => onChange(getOptionValue(option))}
            >
              {getDisplayText(option)}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default FilterDropdown;

// value={new Date(filters.date).toDateString()}
// createdDate: new Date().toISOString().split("T")[0]
