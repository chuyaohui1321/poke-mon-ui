import React from 'react';
import { cn } from '@/lib/utils';
import { PaginationProps } from '@/types';

const Pagination = React.forwardRef<HTMLDivElement, PaginationProps>(
  ({
    className,
    currentPage,
    totalPages,
    onPageChange,
    pageSize,
    totalItems,
    showPageNumbers = true,
    disabled = false,
    ...props
  }, ref) => {
    const handlePageChange = (page: number) => {
      if (page < 1 || page > totalPages || disabled) return;
      onPageChange(page);
    };

    const getPageNumbers = () => {
      const pages: (number | '...')[] = [];
      const maxVisiblePages = 5;
      
      if (totalPages <= maxVisiblePages) {
        for (let i = 1; i <= totalPages; i++) {
          pages.push(i);
        }
      } else {
        if (currentPage <= 3) {
          for (let i = 1; i <= 4; i++) {
            pages.push(i);
          }
          pages.push('...');
          pages.push(totalPages);
        } else if (currentPage >= totalPages - 2) {
          pages.push(1);
          pages.push('...');
          for (let i = totalPages - 3; i <= totalPages; i++) {
            pages.push(i);
          }
        } else {
          pages.push(1);
          pages.push('...');
          for (let i = currentPage - 1; i <= currentPage + 1; i++) {
            pages.push(i);
          }
          pages.push('...');
          pages.push(totalPages);
        }
      }
      
      return pages;
    };

    const pageNumbers = getPageNumbers();

    return (
      <div
        ref={ref}
        className={cn('flex flex-col sm:flex-row items-center justify-between gap-4', className)}
        {...props}
      >
        {(pageSize !== undefined && totalItems !== undefined) && (
          <div className="text-sm text-gray-600">
            Showing <span className="font-semibold text-pokemon-blue">{(currentPage - 1) * pageSize + 1}</span> to{' '}
            <span className="font-semibold text-pokemon-blue">{Math.min(currentPage * pageSize, totalItems)}</span> of{' '}
            <span className="font-semibold text-pokemon-blue">{totalItems}</span> items
          </div>
        )}
        
        <div className="flex items-center gap-2">
          <button
            onClick={() => handlePageChange(currentPage - 1)}
            disabled={currentPage <= 1 || disabled}
            className={cn(
              'flex items-center justify-center w-10 h-10 rounded-lg font-medium transition-all duration-200',
              currentPage <= 1 || disabled
                ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                : 'bg-white border-2 border-pokemon-blue text-pokemon-blue hover:bg-pokemon-blue hover:text-white shadow-md'
            )}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          
          {showPageNumbers && (
            <div className="flex items-center gap-2">
              {pageNumbers.map((page, index) => (
                page === '...' ? (
                  <span key={index} className="px-2 text-gray-500">...</span>
                ) : (
                  <button
                    key={index}
                    onClick={() => handlePageChange(page)}
                    disabled={disabled}
                    className={cn(
                      'flex items-center justify-center w-10 h-10 rounded-lg font-medium transition-all duration-200',
                      currentPage === page
                        ? 'bg-gradient-to-r from-pokemon-blue to-pokemon-darkBlue text-white shadow-lg'
                        : 'bg-white border-2 border-pokemon-blue text-pokemon-blue hover:bg-pokemon-blue hover:text-white shadow-md'
                    )}
                  >
                    {page}
                  </button>
                )
              ))}
            </div>
          )}
          
          <button
            onClick={() => handlePageChange(currentPage + 1)}
            disabled={currentPage >= totalPages || disabled}
            className={cn(
              'flex items-center justify-center w-10 h-10 rounded-lg font-medium transition-all duration-200',
              currentPage >= totalPages || disabled
                ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                : 'bg-white border-2 border-pokemon-blue text-pokemon-blue hover:bg-pokemon-blue hover:text-white shadow-md'
            )}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>
    );
  }
);

Pagination.displayName = 'Pagination';

export { Pagination };
