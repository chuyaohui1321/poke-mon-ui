import React, { useState } from 'react';
import { cn } from '@/lib/utils';
import { TableProps } from '@/types';
import { Pagination } from '../Pagination';

const Table = React.forwardRef<HTMLDivElement, TableProps>(
  ({
    className,
    columns,
    data,
    sortKey: externalSortKey,
    sortDirection: externalSortDirection,
    onSort,
    pagination = false,
    currentPage: externalCurrentPage = 1,
    pageSize = 10,
    totalItems,
    onPageChange,
    ...props
  }, ref) => {
    const [internalSortKey, setInternalSortKey] = useState<string | undefined>(undefined);
    const [internalSortDirection, setInternalSortDirection] = useState<'asc' | 'desc'>('asc');
    const [internalCurrentPage, setInternalCurrentPage] = useState(1);

    const isControlledSort = externalSortKey !== undefined;
    const sortKey = isControlledSort ? externalSortKey : internalSortKey;
    const sortDirection = isControlledSort ? externalSortDirection : internalSortDirection;

    const isControlledPagination = externalCurrentPage !== undefined;
    const currentPage = isControlledPagination ? externalCurrentPage : internalCurrentPage;

    const handleSort = (key: string) => {
      const newDirection = sortKey === key && sortDirection === 'asc' ? 'desc' : 'asc';
      
      if (isControlledSort && onSort) {
        onSort(key, newDirection);
      } else {
        setInternalSortKey(key);
        setInternalSortDirection(newDirection);
      }
    };

    const handlePageChange = (page: number) => {
      if (isControlledPagination && onPageChange) {
        onPageChange(page);
      } else {
        setInternalCurrentPage(page);
      }
    };

    const sortedData = [...data].sort((a, b) => {
      if (!sortKey) return 0;
      
      const aVal = a[sortKey];
      const bVal = b[sortKey];
      
      if (aVal < bVal) return sortDirection === 'asc' ? -1 : 1;
      if (aVal > bVal) return sortDirection === 'asc' ? 1 : -1;
      return 0;
    });

    const displayedData = pagination 
      ? sortedData.slice((currentPage - 1) * pageSize, currentPage * pageSize)
      : sortedData;

    const totalPages = pagination 
      ? Math.ceil((totalItems || data.length) / pageSize)
      : 0;

    return (
      <div ref={ref} className={cn('w-full', className)} {...props}>
        <div className="overflow-x-auto rounded-xl border-2 border-pokemon-yellow bg-white shadow-lg">
          <table className="w-full">
            <thead className="bg-gradient-to-r from-pokemon-blue to-pokemon-darkBlue">
              <tr>
                {columns.map((column) => (
                  <th
                    key={column.key}
                    className={cn(
                      'px-4 py-3 text-left text-sm font-semibold text-white',
                      column.sortable && 'cursor-pointer select-none hover:bg-pokemon-darkBlue transition-colors'
                    )}
                    onClick={() => column.sortable && handleSort(column.key)}
                  >
                    <div className="flex items-center gap-2">
                      {column.header}
                      {column.sortable && (
                        <span className="flex flex-col">
                          <svg
                            className={cn(
                              'w-3 h-3',
                              sortKey === column.key && sortDirection === 'asc' 
                                ? 'text-pokemon-yellow' 
                                : 'text-white/50'
                            )}
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
                          </svg>
                          <svg
                            className={cn(
                              'w-3 h-3 -mt-1',
                              sortKey === column.key && sortDirection === 'desc' 
                                ? 'text-pokemon-yellow' 
                                : 'text-white/50'
                            )}
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                          </svg>
                        </span>
                      )}
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {displayedData.map((row, rowIndex) => (
                <tr
                  key={rowIndex}
                  className="hover:bg-pokemon-yellow/10 transition-colors"
                >
                  {columns.map((column) => (
                    <td key={column.key} className="px-4 py-3 text-sm text-gray-700">
                      {column.render 
                        ? column.render(row[column.key], row, rowIndex)
                        : row[column.key]}
                    </td>
                  ))}
                </tr>
              ))}
              {displayedData.length === 0 && (
                <tr>
                  <td
                    colSpan={columns.length}
                    className="px-4 py-8 text-center text-gray-500"
                  >
                    No data available
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        {pagination && (
          <div className="mt-4">
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={handlePageChange}
              pageSize={pageSize}
              totalItems={totalItems || data.length}
            />
          </div>
        )}
      </div>
    );
  }
);

Table.displayName = 'Table';

export { Table };
