'use client';

interface TableElementEditorProps {
  tableHeaders: string[];
  setTableHeaders: (headers: string[]) => void;
  tableRows: string[][];
  setTableRows: (rows: string[][]) => void;
}

export function TableElementEditor({
  tableHeaders,
  setTableHeaders,
  tableRows,
  setTableRows,
}: TableElementEditorProps) {
  const addColumn = () => {
    const newHeaders = [...tableHeaders, `Column ${tableHeaders.length + 1}`];
    const newRows = tableRows.map(row => [...row, '']);
    setTableHeaders(newHeaders);
    setTableRows(newRows);
  };

  const removeColumn = (index: number) => {
    if (tableHeaders.length <= 1) return;
    const newHeaders = tableHeaders.filter((_, i) => i !== index);
    const newRows = tableRows.map(row => row.filter((_, i) => i !== index));
    setTableHeaders(newHeaders);
    setTableRows(newRows);
  };

  const addRow = () => {
    const newRow = new Array(tableHeaders.length).fill('');
    setTableRows([...tableRows, newRow]);
  };

  const removeRow = (index: number) => {
    if (tableRows.length <= 1) return;
    setTableRows(tableRows.filter((_, i) => i !== index));
  };

  const updateHeader = (index: number, value: string) => {
    const newHeaders = [...tableHeaders];
    newHeaders[index] = value;
    setTableHeaders(newHeaders);
  };

  const updateCell = (rowIndex: number, colIndex: number, value: string) => {
    const newRows = [...tableRows];
    newRows[rowIndex][colIndex] = value;
    setTableRows(newRows);
  };

  return (
    <>
      <div className='space-y-4'>
        <div className='flex items-center justify-between'>
          <h4 className='text-sm font-medium text-gray-700'>Table Headers</h4>
          <button
            onClick={addColumn}
            className='px-3 py-1 bg-blue-500 text-white text-sm rounded hover:bg-blue-600 transition-colors'
          >
            Add Column
          </button>
        </div>

        <div className='flex gap-2 flex-wrap'>
          {tableHeaders.map((header, index) => (
            <div key={index} className='flex items-center gap-1'>
              <input
                type='text'
                value={header}
                onChange={e => updateHeader(index, e.target.value)}
                className='p-2 border border-gray-300 rounded text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent'
                placeholder={`Column ${index + 1}`}
              />
              {tableHeaders.length > 1 && (
                <button
                  onClick={() => removeColumn(index)}
                  className='p-1 text-red-500 hover:text-red-700 transition-colors'
                >
                  ×
                </button>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className='space-y-4'>
        <div className='flex items-center justify-between'>
          <h4 className='text-sm font-medium text-gray-700'>Table Rows</h4>
          <button
            onClick={addRow}
            className='px-3 py-1 bg-green-500 text-white text-sm rounded hover:bg-green-600 transition-colors'
          >
            Add Row
          </button>
        </div>

        <div className='space-y-2 max-h-60 overflow-y-auto'>
          {tableRows.map((row, rowIndex) => (
            <div key={rowIndex} className='flex items-center gap-1'>
              <span className='text-xs text-gray-500 w-8'>{rowIndex + 1}</span>
              {row.map((cell, colIndex) => (
                <input
                  key={colIndex}
                  type='text'
                  value={cell}
                  onChange={e => updateCell(rowIndex, colIndex, e.target.value)}
                  className='p-2 border border-gray-300 rounded text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent'
                  placeholder={tableHeaders[colIndex] || `Cell ${colIndex + 1}`}
                />
              ))}
              {tableRows.length > 1 && (
                <button
                  onClick={() => removeRow(rowIndex)}
                  className='p-1 text-red-500 hover:text-red-700 transition-colors'
                >
                  ×
                </button>
              )}
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
