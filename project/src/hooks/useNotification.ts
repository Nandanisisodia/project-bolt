import { useState } from 'react';
import { NotificationType } from '../types';

interface Notification {
  message: string;
  type: NotificationType;
  show: boolean;
}

export const useNotification = () => {
  const [notification, setNotification] = useState<Notification>({
    message: '',
    type: 'success',
    show: false
  });

  const showNotification = (message: string, type: NotificationType = 'success') => {
    setNotification({ message, type, show: true });
    
    setTimeout(() => {
      setNotification(prev => ({ ...prev, show: false }));
    }, 3000);
  };

  return {
    notification,
    showNotification
  };
};