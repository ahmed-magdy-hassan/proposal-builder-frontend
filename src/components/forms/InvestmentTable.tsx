'use client';

import {
  Plus,
  Minus,
  Edit3,
  Trash2,
  Calculator,
  DollarSign,
} from 'lucide-react';
import React, { useState, useEffect } from 'react';

import { cn } from '@/lib/utils';
import { formatCurrency, calculateTableTotal } from '@/lib/utils';

interface InvestmentItem {
  id: string;
  title: string;
  description: string;
  quantity: number;
  unitPrice: number;
  total: number;
  category?: string;
}

interface InvestmentTableProps {
  data: {
    headers: string[];
    rows: (string | number)[][];
    hasSubtotal?: boolean;
    hasTotal?: boolean;
    subtotalRow?: number;
    totalRow?: number;
    currency?: string;
  };
  onUpdate: (data: any) => void;
  isEditable?: boolean;
}

export function InvestmentTable({
  data,
  onUpdate,
  isEditable = false,
}: InvestmentTableProps) {
  const [items, setItems] = useState<InvestmentItem[]>([]);
  const [isEditing, setIsEditing] = useState(false);
  const [editingItem, setEditingItem] = useState<InvestmentItem | null>(null);

  // Initialize items from data
  useEffect(() => {
    if (data.rows && data.rows.length > 0) {
      const investmentItems: InvestmentItem[] = data.rows.map((row, index) => ({
        id: `item-${index}`,
        title: row[0]?.toString() || '',
        description: row[1]?.toString() || '',
        quantity: typeof row[2] === 'number' ? row[2] : 1,
        unitPrice: typeof row[3] === 'number' ? row[3] : 0,
        total: typeof row[4] === 'number' ? row[4] : 0,
        category: row[5]?.toString() || 'General',
      }));
      setItems(investmentItems);
    }
  }, [data.rows]);

  const addItem = () => {
    const newItem: InvestmentItem = {
      id: `item-${Date.now()}`,
      title: '',
      description: '',
      quantity: 1,
      unitPrice: 0,
      total: 0,
      category: 'General',
    };
    setItems([...items, newItem]);
    setIsEditing(true);
    setEditingItem(newItem);
  };

  const updateItem = (id: string, updates: Partial<InvestmentItem>) => {
    const updatedItems = items.map(item => {
      if (item.id === id) {
        const updated = { ...item, ...updates };
        // Recalculate total
        updated.total = updated.quantity * updated.unitPrice;
        return updated;
      }
      return item;
    });
    setItems(updatedItems);
    updateData(updatedItems);
  };

  const deleteItem = (id: string) => {
    const updatedItems = items.filter(item => item.id !== id);
    setItems(updatedItems);
    updateData(updatedItems);
  };

  const updateData = (updatedItems: InvestmentItem[]) => {
    const headers = [
      'Item',
      'Description',
      'Quantity',
      'Unit Price',
      'Total',
      'Category',
    ];
    const rows = updatedItems.map(item => [
      item.title,
      item.description,
      item.quantity,
      item.unitPrice,
      item.total,
      item.category || 'General',
    ]);

    onUpdate({
      ...data,
      headers,
      rows,
    });
  };

  const calculateSubtotal = () => {
    return items.reduce((sum, item) => sum + item.total, 0);
  };

  const calculateTax = (rate: number = 0.1) => {
    return calculateSubtotal() * rate;
  };

  const calculateTotal = () => {
    return calculateSubtotal() + calculateTax();
  };

  const subtotal = calculateSubtotal();
  const tax = calculateTax();
  const total = calculateTotal();

  if (isEditing && editingItem) {
    return (
      <div className='p-6 bg-white border border-gray-200 rounded-lg'>
        <div className='flex items-center justify-between mb-4'>
          <h3 className='text-lg font-semibold text-gray-900'>
            Edit Investment Item
          </h3>
          <button
            onClick={() => {
              setIsEditing(false);
              setEditingItem(null);
            }}
            className='text-gray-500 hover:text-gray-700'
          >
            <Minus size={20} />
          </button>
        </div>

        <div className='space-y-4'>
          <div className='grid grid-cols-2 gap-4'>
            <div>
              <label className='block text-sm font-medium text-gray-700 mb-2'>
                Item Title
              </label>
              <input
                type='text'
                value={editingItem.title}
                onChange={e =>
                  setEditingItem({ ...editingItem, title: e.target.value })
                }
                className='w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent'
                placeholder='e.g., Web Development'
              />
            </div>
            <div>
              <label className='block text-sm font-medium text-gray-700 mb-2'>
                Category
              </label>
              <select
                value={editingItem.category || 'General'}
                onChange={e =>
                  setEditingItem({ ...editingItem, category: e.target.value })
                }
                className='w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent'
              >
                <option value='Development'>Development</option>
                <option value='Design'>Design</option>
                <option value='Testing'>Testing</option>
                <option value='Deployment'>Deployment</option>
                <option value='Maintenance'>Maintenance</option>
                <option value='General'>General</option>
              </select>
            </div>
          </div>

          <div>
            <label className='block text-sm font-medium text-gray-700 mb-2'>
              Description
            </label>
            <textarea
              value={editingItem.description}
              onChange={e =>
                setEditingItem({ ...editingItem, description: e.target.value })
              }
              className='w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent'
              rows={3}
              placeholder='Detailed description of the item...'
            />
          </div>

          <div className='grid grid-cols-3 gap-4'>
            <div>
              <label className='block text-sm font-medium text-gray-700 mb-2'>
                Quantity
              </label>
              <input
                type='number'
                value={editingItem.quantity}
                onChange={e =>
                  setEditingItem({
                    ...editingItem,
                    quantity: parseInt(e.target.value) || 1,
                  })
                }
                className='w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent'
                min='1'
              />
            </div>
            <div>
              <label className='block text-sm font-medium text-gray-700 mb-2'>
                Unit Price
              </label>
              <input
                type='number'
                value={editingItem.unitPrice}
                onChange={e =>
                  setEditingItem({
                    ...editingItem,
                    unitPrice: parseFloat(e.target.value) || 0,
                  })
                }
                className='w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent'
                step='0.01'
                min='0'
              />
            </div>
            <div>
              <label className='block text-sm font-medium text-gray-700 mb-2'>
                Total
              </label>
              <div className='px-3 py-2 bg-gray-50 border border-gray-300 rounded-lg text-gray-700'>
                {formatCurrency(
                  editingItem.quantity * editingItem.unitPrice,
                  data.currency
                )}
              </div>
            </div>
          </div>

          <div className='flex justify-end gap-2'>
            <button
              onClick={() => {
                setIsEditing(false);
                setEditingItem(null);
              }}
              className='px-4 py-2 text-gray-600 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors'
            >
              Cancel
            </button>
            <button
              onClick={() => {
                updateItem(editingItem.id, editingItem);
                setIsEditing(false);
                setEditingItem(null);
              }}
              className='px-4 py-2 bg-blue-600 text-white hover:bg-blue-700 rounded-lg transition-colors'
            >
              Save Item
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className='space-y-4'>
      {/* Investment Table */}
      <div className='overflow-x-auto bg-white border border-gray-200 rounded-lg'>
        <table className='w-full border-collapse'>
          <thead className='bg-gray-50'>
            <tr>
              <th className='px-4 py-3 text-left text-sm font-semibold text-gray-900 border-b border-gray-200'>
                Item
              </th>
              <th className='px-4 py-3 text-left text-sm font-semibold text-gray-900 border-b border-gray-200'>
                Description
              </th>
              <th className='px-4 py-3 text-center text-sm font-semibold text-gray-900 border-b border-gray-200'>
                Qty
              </th>
              <th className='px-4 py-3 text-right text-sm font-semibold text-gray-900 border-b border-gray-200'>
                Unit Price
              </th>
              <th className='px-4 py-3 text-right text-sm font-semibold text-gray-900 border-b border-gray-200'>
                Total
              </th>
              {isEditable && (
                <th className='px-4 py-3 text-center text-sm font-semibold text-gray-900 border-b border-gray-200'>
                  Actions
                </th>
              )}
            </tr>
          </thead>
          <tbody>
            {items.map((item, index) => (
              <tr
                key={item.id}
                className='border-b border-gray-100 hover:bg-gray-50'
              >
                <td className='px-4 py-3 text-sm font-medium text-gray-900'>
                  {item.title || `Item ${index + 1}`}
                </td>
                <td className='px-4 py-3 text-sm text-gray-600 max-w-xs truncate'>
                  {item.description || 'No description'}
                </td>
                <td className='px-4 py-3 text-center text-sm text-gray-900'>
                  {item.quantity}
                </td>
                <td className='px-4 py-3 text-right text-sm text-gray-900'>
                  {formatCurrency(item.unitPrice, data.currency)}
                </td>
                <td className='px-4 py-3 text-right text-sm font-medium text-gray-900'>
                  {formatCurrency(item.total, data.currency)}
                </td>
                {isEditable && (
                  <td className='px-4 py-3 text-center'>
                    <div className='flex items-center justify-center gap-1'>
                      <button
                        onClick={() => {
                          setEditingItem(item);
                          setIsEditing(true);
                        }}
                        className='p-1 text-gray-400 hover:text-blue-600 transition-colors'
                      >
                        <Edit3 size={14} />
                      </button>
                      <button
                        onClick={() => deleteItem(item.id)}
                        className='p-1 text-gray-400 hover:text-red-600 transition-colors'
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
          <tfoot className='bg-gray-50'>
            <tr className='border-t-2 border-gray-300'>
              <td
                colSpan={4}
                className='px-4 py-3 text-right text-sm font-semibold text-gray-900'
              >
                Subtotal:
              </td>
              <td className='px-4 py-3 text-right text-sm font-semibold text-gray-900'>
                {formatCurrency(subtotal, data.currency)}
              </td>
              {isEditable && <td></td>}
            </tr>
            <tr className='border-t border-gray-200'>
              <td
                colSpan={4}
                className='px-4 py-3 text-right text-sm font-medium text-gray-700'
              >
                Tax (10%):
              </td>
              <td className='px-4 py-3 text-right text-sm font-medium text-gray-700'>
                {formatCurrency(tax, data.currency)}
              </td>
              {isEditable && <td></td>}
            </tr>
            <tr className='border-t-2 border-gray-600 bg-green-50'>
              <td
                colSpan={4}
                className='px-4 py-3 text-right text-lg font-bold text-green-900'
              >
                Total:
              </td>
              <td className='px-4 py-3 text-right text-lg font-bold text-green-900'>
                {formatCurrency(total, data.currency)}
              </td>
              {isEditable && <td></td>}
            </tr>
          </tfoot>
        </table>
      </div>

      {/* Add Item Button */}
      {isEditable && (
        <div className='flex justify-center'>
          <button
            onClick={addItem}
            className='flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors'
          >
            <Plus size={16} />
            Add Investment Item
          </button>
        </div>
      )}

      {/* Summary Cards */}
      <div className='grid grid-cols-3 gap-4'>
        <div className='bg-blue-50 p-4 rounded-lg'>
          <div className='flex items-center gap-2 mb-2'>
            <Calculator size={16} className='text-blue-600' />
            <span className='text-sm font-medium text-blue-900'>Subtotal</span>
          </div>
          <div className='text-xl font-bold text-blue-900'>
            {formatCurrency(subtotal, data.currency)}
          </div>
        </div>

        <div className='bg-orange-50 p-4 rounded-lg'>
          <div className='flex items-center gap-2 mb-2'>
            <DollarSign size={16} className='text-orange-600' />
            <span className='text-sm font-medium text-orange-900'>Tax</span>
          </div>
          <div className='text-xl font-bold text-orange-900'>
            {formatCurrency(tax, data.currency)}
          </div>
        </div>

        <div className='bg-green-50 p-4 rounded-lg'>
          <div className='flex items-center gap-2 mb-2'>
            <DollarSign size={16} className='text-green-600' />
            <span className='text-sm font-medium text-green-900'>Total</span>
          </div>
          <div className='text-xl font-bold text-green-900'>
            {formatCurrency(total, data.currency)}
          </div>
        </div>
      </div>
    </div>
  );
}
