import React from 'react';
import { CheckCircleIcon, ExclamationTriangleIcon, XCircleIcon } from '@heroicons/react/24/outline';

const Notification = ({ type, message, onClose }) => {
  const getIcon = () => {
    switch (type) {
      case 'success':
        return <CheckCircleIcon className="h-6 w-6 text-green-400" />;
      case 'warning':
        return <ExclamationTriangleIcon className="h-6 w-6 text-yellow-400" />;
      case 'error':
        return <XCircleIcon className="h-6 w-6 text-red-400" />;
      default:
        return null;
    }
  };

  const getBgColor = () => {
    switch (type) {
      case 'success':
        return 'bg-green-50';
      case 'warning':
        return 'bg-yellow-50';
      case 'error':
        return 'bg-red-50';
      default:
        return 'bg-gray-50';
    }
  };

  return (
    <div className={`${getBgColor()} border-l-4 ${
      type === 'success' ? 'border-green-400' :
      type === 'warning' ? 'border-yellow-400' :
      type === 'error' ? 'border-red-400' : 'border-gray-400'
    } p-4 rounded-r-lg shadow-md max-w-md mx-auto mb-4`}>
      <div className="flex items-start">
        <div className="flex-shrink-0">
          {getIcon()}
        </div>
        <div className="ml-3 flex-1">
          <p className={`text-sm font-medium ${
            type === 'success' ? 'text-green-800' :
            type === 'warning' ? 'text-yellow-800' :
            type === 'error' ? 'text-red-800' : 'text-gray-800'
          }`}>
            {message}
          </p>
        </div>
        <button
          onClick={onClose}
          className="ml-4 flex-shrink-0 text-gray-400 hover:text-gray-600"
        >
          <XCircleIcon className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
};

export default Notification;