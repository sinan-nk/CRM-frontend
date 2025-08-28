import React from "react";
import "bootstrap-icons/font/bootstrap-icons.css";
import style from "../../styles/ticketStyle/Pagination.module.css";

const Pagination = ({ currentPage, totalPages, onPageChange }) => {
  if (totalPages <= 1) return null;

  const previousButtonDisabled = currentPage === 1;
  const nextButtonDisabled = currentPage === totalPages;

  const onPreviousButtonClick = () => {
    if (currentPage > 1) {
      onPageChange(currentPage - 1);
    }
  };

  const onNextButtonClick = () => {
    if (currentPage < totalPages) {
      onPageChange(currentPage + 1);
    }
  };

  
  const getPageNumbers = () => {
    const pages = [];
    const maxPagesToShow = 5;
    
    if (totalPages <= maxPagesToShow) {
      
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
     
      pages.push(1);
      
      
      if (currentPage > 3) {
        pages.push('...');
      }
      
 
      const start = Math.max(2, currentPage - 1);
      const end = Math.min(totalPages - 1, currentPage + 1);
      
      for (let i = start; i <= end; i++) {
        if (i !== 1 && i !== totalPages) {
          pages.push(i);
        }
      }
      
    
      if (currentPage < totalPages - 2) {
        pages.push('...');
      }
      
    
      if (totalPages > 1) {
        pages.push(totalPages);
      }
    }
    
    return pages;
  };

  const pageNumbers = getPageNumbers();

  return (
    <div className="d-flex justify-content-between align-items-center">
      <button
        className={`btn btn-transparent btn-sm ${style.buttonNoOutline} ${
          previousButtonDisabled ? "text-muted" : style.button
        }`}
        disabled={previousButtonDisabled}
        onClick={onPreviousButtonClick}
      >
        <i className="bi bi-arrow-left me-1"></i>
        Previous
      </button>
      
      <div className="d-flex gap-1">
        {pageNumbers.map((page, index) => {
          if (page === '...') {
            return (
              <span key={index} className="px-2 py-1 text-muted">
                ...
              </span>
            );
          }
          
          return (
            <button
              key={index}
              className={`btn btn-sm ${style.buttonNoOutline} ${
                currentPage === page 
                  ? `${style.currentPage} btn-primary text-white` 
                  : `${style.text} btn-outline-light text-dark`
              }`}
              onClick={() => onPageChange(page)}
            >
              {page}
            </button>
          );
        })}
      </div>
      
      <button
        className={`btn btn-transparent btn-sm ${style.buttonNoOutline} ${
          nextButtonDisabled ? "text-muted" : style.button
        }`}
        disabled={nextButtonDisabled}
        onClick={onNextButtonClick}
      >
        Next
        <i className="bi bi-arrow-right ms-1"></i>
      </button>
    </div>
  );
};

export default Pagination;
