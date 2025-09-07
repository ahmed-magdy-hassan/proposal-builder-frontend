'use client';

import React from 'react';

import { cn, formatCurrency } from '@/lib/utils';

interface TableRendererProps {
  content: {
    id: string;
    data: {
      headers: string[];
      rows: (string | number)[][];
      hasSubtotal?: boolean;
      hasTotal?: boolean;
      subtotalRow?: number;
      totalRow?: number;
      currency?: string;
    };
    styles?: {
      margin?: {
        top?: number;
        right?: number;
        bottom?: number;
        left?: number;
      };
      padding?: {
        top?: number;
        right?: number;
        bottom?: number;
        left?: number;
      };
    };
  };
}

export function TableRenderer({ content }: TableRendererProps) {
  const { data, styles } = content;
  const {
    headers,
    rows,
    hasSubtotal,
    hasTotal,
    subtotalRow,
    totalRow,
    currency = 'USD',
  } = data;

  const containerStyle: React.CSSProperties = {
    margin: styles?.margin
      ? `${styles.margin.top || 0}px ${styles.margin.right || 0}px ${styles.margin.bottom || 0}px ${styles.margin.left || 0}px`
      : undefined,
    padding: styles?.padding
      ? `${styles.padding.top || 0}px ${styles.padding.right || 0}px ${styles.padding.bottom || 0}px ${styles.padding.left || 0}px`
      : undefined,
  };

  // Calculate total from rows (assuming last column contains amounts)
  const total = rows.reduce((sum, row) => {
    const lastCell = row[row.length - 1];
    const amount = parseFloat(String(lastCell)) || 0;
    return sum + amount;
  }, 0);

  return (
    <div className='overflow-x-auto' style={containerStyle}>
      <table className='w-full border-collapse border border-gray-300 rounded-lg overflow-hidden'>
        {/* Header */}
        <thead className='bg-gray-50'>
          <tr>
            {headers.map((header, index) => (
              <th
                key={index}
                className='px-4 py-3 text-left text-sm font-semibold text-gray-900 border-b border-gray-300'
              >
                {header}
              </th>
            ))}
          </tr>
        </thead>

        {/* Body */}
        <tbody>
          {rows.map((row, rowIndex) => {
            const isSubtotalRow = hasSubtotal && subtotalRow === rowIndex;
            const isTotalRow = hasTotal && totalRow === rowIndex;

            return (
              <tr
                key={rowIndex}
                className={cn(
                  'border-b border-gray-200 hover:bg-gray-50',
                  isSubtotalRow && 'bg-blue-50 font-semibold',
                  isTotalRow && 'bg-green-50 font-bold text-lg'
                )}
              >
                {row.map((cell, cellIndex) => (
                  <td
                    key={cellIndex}
                    className={cn(
                      'px-4 py-3 text-sm text-gray-900',
                      isSubtotalRow && 'text-blue-900',
                      isTotalRow && 'text-green-900'
                    )}
                  >
                    {cellIndex === row.length - 1 && typeof cell === 'number'
                      ? formatCurrency(cell, currency)
                      : cell}
                  </td>
                ))}
              </tr>
            );
          })}
        </tbody>

        {/* Footer with totals if needed */}
        {(hasSubtotal || hasTotal) && (
          <tfoot className='bg-gray-100'>
            {hasSubtotal && subtotalRow === undefined && (
              <tr className='border-t-2 border-gray-400'>
                <td
                  colSpan={headers.length - 1}
                  className='px-4 py-3 text-right text-sm font-semibold text-gray-900'
                >
                  Subtotal:
                </td>
                <td className='px-4 py-3 text-sm font-semibold text-gray-900'>
                  {formatCurrency(total * 0.8, currency)}
                </td>
              </tr>
            )}
            {hasTotal && totalRow === undefined && (
              <tr className='border-t-2 border-gray-600 bg-green-50'>
                <td
                  colSpan={headers.length - 1}
                  className='px-4 py-3 text-right text-lg font-bold text-green-900'
                >
                  Total:
                </td>
                <td className='px-4 py-3 text-lg font-bold text-green-900'>
                  {formatCurrency(total, currency)}
                </td>
              </tr>
            )}
          </tfoot>
        )}
      </table>
    </div>
  );
}
