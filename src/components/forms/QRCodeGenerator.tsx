'use client';

import {
  QrCode,
  Download,
  Copy,
  Check,
  Settings,
  Link,
  Mail,
  Phone,
  MapPin,
} from 'lucide-react';
import QRCode from 'qrcode';
import React, { useState, useEffect } from 'react';

import { cn } from '@/lib/utils';

interface QRCodeGeneratorProps {
  onQRCodeGenerated?: (qrCodeData: string) => void;
  className?: string;
}

type QRCodeType = 'url' | 'email' | 'phone' | 'text' | 'location';

export function QRCodeGenerator({
  onQRCodeGenerated,
  className,
}: QRCodeGeneratorProps) {
  const [qrCodeData, setQrCodeData] = useState('');
  const [qrCodeImage, setQrCodeImage] = useState('');
  const [qrCodeType, setQrCodeType] = useState<QRCodeType>('url');
  const [isGenerating, setIsGenerating] = useState(false);
  const [isCopied, setIsCopied] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [qrOptions, setQrOptions] = useState({
    width: 200,
    margin: 2,
    color: {
      dark: '#000000',
      light: '#FFFFFF',
    },
    errorCorrectionLevel: 'M' as 'L' | 'M' | 'Q' | 'H',
  });

  const generateQRCode = async () => {
    if (!qrCodeData.trim()) return;

    setIsGenerating(true);
    try {
      let dataToEncode = qrCodeData;

      // Format data based on type
      switch (qrCodeType) {
        case 'email':
          dataToEncode = `mailto:${qrCodeData}`;
          break;
        case 'phone':
          dataToEncode = `tel:${qrCodeData}`;
          break;
        case 'location':
          dataToEncode = `geo:${qrCodeData}`;
          break;
        case 'url':
          dataToEncode = qrCodeData.startsWith('http')
            ? qrCodeData
            : `https://${qrCodeData}`;
          break;
        default:
          dataToEncode = qrCodeData;
      }

      const qrCodeImageData = await QRCode.toDataURL(dataToEncode, {
        width: qrOptions.width,
        margin: qrOptions.margin,
        color: qrOptions.color,
        errorCorrectionLevel: qrOptions.errorCorrectionLevel,
      });

      setQrCodeImage(qrCodeImageData);
      onQRCodeGenerated?.(qrCodeImageData);
    } catch (error) {
      console.error('Error generating QR code:', error);
    } finally {
      setIsGenerating(false);
    }
  };

  const copyToClipboard = async () => {
    if (qrCodeImage) {
      try {
        // Convert data URL to blob
        const response = await fetch(qrCodeImage);
        const blob = await response.blob();

        await navigator.clipboard.write([
          new ClipboardItem({
            'image/png': blob,
          }),
        ]);

        setIsCopied(true);
        setTimeout(() => setIsCopied(false), 2000);
      } catch (error) {
        console.error('Error copying to clipboard:', error);
      }
    }
  };

  const downloadQRCode = () => {
    if (qrCodeImage) {
      const link = document.createElement('a');
      link.href = qrCodeImage;
      link.download = `qr-code-${Date.now()}.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  const getPlaceholder = () => {
    switch (qrCodeType) {
      case 'url':
        return 'https://example.com';
      case 'email':
        return 'contact@example.com';
      case 'phone':
        return '+1234567890';
      case 'location':
        return 'latitude,longitude';
      default:
        return 'Enter text to encode';
    }
  };

  const getIcon = () => {
    switch (qrCodeType) {
      case 'url':
        return <Link size={16} />;
      case 'email':
        return <Mail size={16} />;
      case 'phone':
        return <Phone size={16} />;
      case 'location':
        return <MapPin size={16} />;
      default:
        return <QrCode size={16} />;
    }
  };

  useEffect(() => {
    if (qrCodeData.trim()) {
      generateQRCode();
    }
  }, [qrCodeData, qrCodeType, qrOptions]);

  return (
    <div className={cn('space-y-4', className)}>
      {/* Header */}
      <div className='flex items-center justify-between'>
        <h3 className='text-lg font-semibold text-gray-900'>
          QR Code Generator
        </h3>
        <button
          onClick={() => setShowSettings(!showSettings)}
          className='p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors'
        >
          <Settings size={16} />
        </button>
      </div>

      {/* Type Selection */}
      <div>
        <label className='block text-sm font-medium text-gray-700 mb-2'>
          QR Code Type
        </label>
        <div className='grid grid-cols-2 md:grid-cols-4 gap-2'>
          {[
            { type: 'url', label: 'URL', icon: <Link size={16} /> },
            { type: 'email', label: 'Email', icon: <Mail size={16} /> },
            { type: 'phone', label: 'Phone', icon: <Phone size={16} /> },
            { type: 'text', label: 'Text', icon: <QrCode size={16} /> },
          ].map(({ type, label, icon }) => (
            <button
              key={type}
              onClick={() => setQrCodeType(type as QRCodeType)}
              className={cn(
                'flex items-center gap-2 px-3 py-2 text-sm rounded-lg border transition-colors',
                qrCodeType === type
                  ? 'border-blue-500 bg-blue-50 text-blue-700'
                  : 'border-gray-300 hover:border-gray-400 text-gray-700'
              )}
            >
              {icon}
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Data Input */}
      <div>
        <label className='block text-sm font-medium text-gray-700 mb-2'>
          Data to Encode
        </label>
        <div className='relative'>
          <div className='absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none'>
            {getIcon()}
          </div>
          <input
            type='text'
            value={qrCodeData}
            onChange={e => setQrCodeData(e.target.value)}
            placeholder={getPlaceholder()}
            className='w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent'
          />
        </div>
      </div>

      {/* Settings Panel */}
      {showSettings && (
        <div className='p-4 bg-gray-50 rounded-lg space-y-4'>
          <h4 className='font-medium text-gray-900'>QR Code Settings</h4>

          <div className='grid grid-cols-2 gap-4'>
            <div>
              <label className='block text-sm font-medium text-gray-700 mb-1'>
                Size (px)
              </label>
              <input
                type='number'
                value={qrOptions.width}
                onChange={e =>
                  setQrOptions({
                    ...qrOptions,
                    width: parseInt(e.target.value) || 200,
                  })
                }
                className='w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent'
                min='100'
                max='1000'
              />
            </div>

            <div>
              <label className='block text-sm font-medium text-gray-700 mb-1'>
                Margin
              </label>
              <input
                type='number'
                value={qrOptions.margin}
                onChange={e =>
                  setQrOptions({
                    ...qrOptions,
                    margin: parseInt(e.target.value) || 2,
                  })
                }
                className='w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent'
                min='0'
                max='10'
              />
            </div>
          </div>

          <div className='grid grid-cols-2 gap-4'>
            <div>
              <label className='block text-sm font-medium text-gray-700 mb-1'>
                Dark Color
              </label>
              <input
                type='color'
                value={qrOptions.color.dark}
                onChange={e =>
                  setQrOptions({
                    ...qrOptions,
                    color: { ...qrOptions.color, dark: e.target.value },
                  })
                }
                className='w-full h-10 rounded border border-gray-300'
              />
            </div>

            <div>
              <label className='block text-sm font-medium text-gray-700 mb-1'>
                Light Color
              </label>
              <input
                type='color'
                value={qrOptions.color.light}
                onChange={e =>
                  setQrOptions({
                    ...qrOptions,
                    color: { ...qrOptions.color, light: e.target.value },
                  })
                }
                className='w-full h-10 rounded border border-gray-300'
              />
            </div>
          </div>

          <div>
            <label className='block text-sm font-medium text-gray-700 mb-1'>
              Error Correction Level
            </label>
            <select
              value={qrOptions.errorCorrectionLevel}
              onChange={e =>
                setQrOptions({
                  ...qrOptions,
                  errorCorrectionLevel: e.target.value as 'L' | 'M' | 'Q' | 'H',
                })
              }
              className='w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent'
            >
              <option value='L'>Low (7%)</option>
              <option value='M'>Medium (15%)</option>
              <option value='Q'>Quartile (25%)</option>
              <option value='H'>High (30%)</option>
            </select>
          </div>
        </div>
      )}

      {/* QR Code Display */}
      {qrCodeImage && (
        <div className='text-center space-y-4'>
          <div className='inline-block p-4 bg-white border border-gray-200 rounded-lg shadow-sm'>
            <img
              src={qrCodeImage}
              alt='Generated QR Code'
              className='max-w-full h-auto'
            />
          </div>

          {/* Actions */}
          <div className='flex justify-center gap-2'>
            <button
              onClick={copyToClipboard}
              className='flex items-center gap-2 px-4 py-2 text-sm text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors'
            >
              {isCopied ? <Check size={16} /> : <Copy size={16} />}
              {isCopied ? 'Copied!' : 'Copy'}
            </button>

            <button
              onClick={downloadQRCode}
              className='flex items-center gap-2 px-4 py-2 text-sm text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors'
            >
              <Download size={16} />
              Download
            </button>
          </div>
        </div>
      )}

      {/* Loading State */}
      {isGenerating && (
        <div className='text-center py-8'>
          <div className='inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600'></div>
          <p className='mt-2 text-sm text-gray-500'>Generating QR Code...</p>
        </div>
      )}

      {/* Empty State */}
      {!qrCodeData.trim() && !isGenerating && (
        <div className='text-center py-8 text-gray-500'>
          <QrCode size={48} className='mx-auto mb-2 text-gray-300' />
          <p>Enter data above to generate a QR code</p>
        </div>
      )}
    </div>
  );
}
