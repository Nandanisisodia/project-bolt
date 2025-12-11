import React from 'react';
import { CheckCircle, AlertCircle } from 'lucide-react';
import { NotificationType } from '../types';

interface NotificationProps {
  message: string;
  type: NotificationType;
  show: boolean;
}

export const Notification: React.FC<NotificationProps> = ({ message, type, show }) => {
  if (!show) return null;

  return (
    <div className={`fixed top-4 right-4 p-4 bg-white rounded-lg shadow-lg border-l-4 z-50 transition-all duration-300 transform ${
      show ? 'translate-x-0' : 'translate-x-full'
    } ${type === 'success' ? 'border-green-500' : 'border-red-500'}`}>
      <div className="flex items-center space-x-3">
        {type === 'success' ? (
          <CheckCircle className="h-6 w-6 text-green-500" />
        ) : (
          <AlertCircle className="h-6 w-6 text-red-500" />
        )}
        <div>
          <h4 className="font-semibold">
            {type === 'success' ? 'Success!' : 'Error!'}
          </h4>
          <p className="text-sm text-gray-600">{message}</p>
        </div>
      </div>
    </div>
  );
};