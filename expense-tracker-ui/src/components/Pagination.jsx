import React from 'react';

const Pagination = ({ currentPage, totalPages, onPageChange }) => {
  const displayTotalPages = totalPages || 1;

  // Create an array of page numbers to display
  // For simplicity and since we don't have too many pages, we can just map all pages
  // If there are too many, we would want to truncate, but given typical dashboard setups, 
  // listing them out works. Let's list a max of 5 around the current page.
  let startPage = Math.max(1, currentPage - 2);
  let endPage = Math.min(displayTotalPages, startPage + 4);
  
  if (endPage - startPage < 4) {
    startPage = Math.max(1, endPage - 4);
  }

  const pages = [];
  for (let i = startPage; i <= endPage; i++) {
    pages.push(i);
  }

  return (
    <div style={{ padding: "0.5rem 0.75rem", display: "flex", justifyContent: "space-between", alignItems: "center", background: "#fff", borderTop: "1px solid #e2e8f0" }}>
      <div style={{ fontSize: "0.8rem", color: "var(--text-secondary)" }}>
        Showing Page {currentPage} of {displayTotalPages}
      </div>

      <div style={{ display: "flex", gap: "0.4rem", alignItems: "center" }}>
        <button
          onClick={() => onPageChange(Math.max(1, currentPage - 1))}
          disabled={currentPage <= 1}
          style={{
            minWidth: "28px",
            height: "28px",
            borderRadius: "6px",
            border: "1px solid #e2e8f0",
            background: currentPage <= 1 ? "#f8fafc" : "#fff",
            color: currentPage <= 1 ? "#cbd5e1" : "var(--text-secondary)",
            cursor: currentPage <= 1 ? "not-allowed" : "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "1rem",
            transition: "all 0.2s"
          }}
          title="Previous Page"
        >
          ‹
        </button>

        {pages.map((page) => (
          <button
            key={page}
            onClick={() => onPageChange(page)}
            style={{
              minWidth: "32px",
              height: "32px",
              borderRadius: "6px",
              border: page === currentPage ? "none" : "1px solid #e2e8f0",
              cursor: "pointer",
              fontSize: "0.8rem",
              fontWeight: 600,
              background: page === currentPage ? "var(--primary, #2563eb)" : "#fff",
              color: page === currentPage ? "#fff" : "var(--text-secondary)",
              transition: "all 0.2s"
            }}
          >
            {page}
          </button>
        ))}

        <button
          onClick={() => onPageChange(Math.min(displayTotalPages, currentPage + 1))}
          disabled={currentPage >= displayTotalPages}
          style={{
            minWidth: "32px",
            height: "32px",
            borderRadius: "6px",
            border: "1px solid #e2e8f0",
            background: currentPage >= displayTotalPages ? "#f8fafc" : "#fff",
            color: currentPage >= displayTotalPages ? "#cbd5e1" : "var(--text-secondary)",
            cursor: currentPage >= displayTotalPages ? "not-allowed" : "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "1rem",
            transition: "all 0.2s"
          }}
          title="Next Page"
        >
          ›
        </button>
      </div>
    </div>
  );
};

export default Pagination;
