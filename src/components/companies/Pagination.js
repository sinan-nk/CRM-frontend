import "bootstrap-icons/font/bootstrap-icons.css";
import  style from "../../styles/companie-Style/pagination.module.css"


const Pagination = ({ currentPage, totalPages, onPageChange }) => {
  const previousButtonDisabled = currentPage === 1;
  const nextButtonDisabled = currentPage === totalPages;

  const onPreviousButtonClick = () => {
    if (!previousButtonDisabled) onPageChange(currentPage - 1);
  };

  const onNextButtonClick = () => {
    if (!nextButtonDisabled) onPageChange(currentPage + 1);
  };

  const renderPageButton = (page) => (
    <button
      key={page}
      className={`btn btn-sm ${style.buttonNoOutline} ${style.text} ${
        currentPage === page
          ? style.currentPage
          : "btn-outline-white text-dark"
      }`}
      onClick={() => onPageChange(page)}
    >
      {page}
    </button>
  );

  const pageButtons = [];

  // Always show first two pages
  pageButtons.push(renderPageButton(1));
  if (totalPages >= 2) {
    pageButtons.push(renderPageButton(2));
  }

  // Ellipsis if needed
  if (totalPages > 5) {
    pageButtons.push(
      <button
        key="ellipsis"
        className={`btn btn-sm ${style.readOnlyButton} ${style.text}`}
        disabled
      >
        ...
      </button>
    );
  }

  // Always show last two pages (e.g. 67, 68)
  if (totalPages > 4) {
    pageButtons.push(renderPageButton(totalPages - 1));
  }
  if (totalPages > 3) {
    pageButtons.push(renderPageButton(totalPages));
  }

  return (
    <div className="d-flex justify-content-between align-items-center mt-3">
      {/* Previous Button */}
      <button
        className={`btn btn-transparent btn-sm ${style.buttonNoOutline} ${
          previousButtonDisabled ? "" : style.button
        }`}
        disabled={previousButtonDisabled}
        onClick={onPreviousButtonClick}
      >
        <i className="bi bi-arrow-left me-1"></i> Previous
      </button>

      {/* Page Buttons */}
      {pageButtons}

      {/* Next Button */}
      <button
        className={`btn btn-transparent btn-sm ${style.buttonNoOutline} ${
          nextButtonDisabled ? "" : style.button
        }`}
        disabled={nextButtonDisabled}
        onClick={onNextButtonClick}
      >
        Next <i className="bi bi-arrow-right ms-1"></i>
      </button>
    </div>
  );
};

export default Pagination;
