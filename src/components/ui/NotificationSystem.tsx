import { AlertCircle, AlertTriangle, CheckCircle, Info, X } from 'lucide-react';
import { useEffect } from 'react';

import { EVENT_TYPES, NOTIFICATION_TYPES } from '@/constants';
import { onEvent } from '@/events/EventBus';
import { useUI } from '@/hooks/useUI';
import { Notification } from '@/types';

const NotificationIcon = ({
  type,
}: {
  type: keyof typeof NOTIFICATION_TYPES;
}) => {
  switch (type) {
    case 'SUCCESS':
      return <CheckCircle className='w-5 h-5 text-green-500' />;
    case 'ERROR':
      return <AlertCircle className='w-5 h-5 text-red-500' />;
    case 'WARNING':
      return <AlertTriangle className='w-5 h-5 text-yellow-500' />;
    case 'INFO':
    default:
      return <Info className='w-5 h-5 text-blue-500' />;
  }
};

const NotificationItem = ({ notification }: { notification: any }) => {
  const { removeNotification } = useUI();

  useEffect(() => {
    if (notification.duration) {
      const timer = setTimeout(() => {
        removeNotification(notification.id);
      }, notification.duration);

      return () => clearTimeout(timer);
    }
  }, [notification.id, notification.duration, removeNotification]);

  const handleClose = () => {
    removeNotification(notification.id);
  };

  return (
    <div className='flex items-start gap-3 p-4 bg-white rounded-lg shadow-lg border border-gray-200 max-w-sm w-full'>
      <NotificationIcon type={notification.type} />
      <div className='flex-1 min-w-0'>
        <p className='text-sm font-medium text-gray-900'>
          {notification.message}
        </p>
      </div>
      <button
        onClick={handleClose}
        className='flex-shrink-0 p-1 hover:bg-gray-100 rounded-full transition-colors'
      >
        <X className='w-4 h-4 text-gray-400' />
      </button>
    </div>
  );
};

export const NotificationSystem = () => {
  const { notifications } = useUI();

  useEffect(() => {
    // Listen for notification events
    const unsubscribeShow = onEvent(
      EVENT_TYPES.NOTIFICATION_SHOW,
      ({ type: _type, message: _message, duration: _duration }) => {
        // This will be handled by the UI slice
      }
    );

    const unsubscribeHide = onEvent(
      EVENT_TYPES.NOTIFICATION_HIDE,
      ({ id: _id }) => {
        // This will be handled by the UI slice
      }
    );

    return () => {
      unsubscribeShow();
      unsubscribeHide();
    };
  }, []);

  if (notifications.length === 0) return null;

  return (
    <div className='fixed top-4 right-4 z-50 space-y-2'>
      {notifications.map((notification: Notification) => (
        <NotificationItem key={notification.id} notification={notification} />
      ))}
    </div>
  );
};

export default NotificationSystem;
