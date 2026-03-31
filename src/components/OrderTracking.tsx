import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, Package, Truck, Home, MapPin } from 'lucide-react';
import { OrderStatus } from '../types';

interface OrderTrackingProps {
  onClose: () => void;
}

export const OrderTracking: React.FC<OrderTrackingProps> = ({ onClose }) => {
  const [status, setStatus] = useState<OrderStatus>('placed');
  const [timeLeft, setTimeLeft] = useState(600); // 10 minutes in seconds

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);

    const statusTimer = setTimeout(() => setStatus('packing'), 3000);
    const statusTimer2 = setTimeout(() => setStatus('out-for-delivery'), 8000);
    const statusTimer3 = setTimeout(() => setStatus('arrived'), 15000);

    return () => {
      clearInterval(timer);
      clearTimeout(statusTimer);
      clearTimeout(statusTimer2);
      clearTimeout(statusTimer3);
    };
  }, []);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const steps = [
    { id: 'placed', label: 'Order Placed', icon: CheckCircle2 },
    { id: 'packing', label: 'Packing', icon: Package },
    { id: 'out-for-delivery', label: 'Out for Delivery', icon: Truck },
    { id: 'arrived', label: 'Arrived', icon: Home },
  ];

  const currentStepIndex = steps.findIndex(s => s.id === status);

  return (
    <div className="fixed inset-0 bg-white z-[60] flex flex-col">
      <div className="p-6 flex items-center justify-between border-b border-gray-100">
        <h2 className="text-xl font-display font-bold">Tracking Order</h2>
        <button onClick={onClose} className="text-brand font-bold text-sm">Close</button>
      </div>

      <div className="flex-grow overflow-y-auto">
        <div className="p-8 bg-brand-light flex flex-col items-center text-center">
          <motion.div
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="w-32 h-32 bg-white rounded-full flex flex-col items-center justify-center shadow-lg border-4 border-brand mb-6"
          >
            <span className="text-3xl font-display font-black text-brand">{formatTime(timeLeft)}</span>
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Minutes</span>
          </motion.div>
          <h3 className="text-2xl font-display font-bold text-gray-900 mb-2">Arriving in 10 mins</h3>
          <p className="text-sm text-gray-600">Our delivery partner is on the way to the store</p>
        </div>

        <div className="p-8 space-y-8">
          {steps.map((step, index) => {
            const Icon = step.icon;
            const isCompleted = index <= currentStepIndex;
            const isCurrent = index === currentStepIndex;

            return (
              <div key={step.id} className="flex items-center gap-4 relative">
                {index < steps.length - 1 && (
                  <div className={`absolute left-6 top-10 w-0.5 h-10 ${index < currentStepIndex ? 'bg-brand' : 'bg-gray-100'}`} />
                )}
                <div className={`w-12 h-12 rounded-full flex items-center justify-center z-10 transition-colors duration-500 ${
                  isCompleted ? 'bg-brand text-white' : 'bg-gray-100 text-gray-300'
                }`}>
                  <Icon className="w-6 h-6" />
                </div>
                <div className="flex flex-col">
                  <span className={`font-bold transition-colors duration-500 ${isCompleted ? 'text-gray-900' : 'text-gray-300'}`}>
                    {step.label}
                  </span>
                  {isCurrent && (
                    <motion.span 
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="text-xs text-brand font-medium"
                    >
                      Current Status
                    </motion.span>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        <div className="px-8 pb-8">
          <div className="bg-gray-50 rounded-2xl p-4 border border-gray-100 flex items-start gap-3">
            <div className="p-2 bg-white rounded-lg shadow-sm">
              <MapPin className="w-5 h-5 text-brand" />
            </div>
            <div>
              <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Delivery Address</p>
              <p className="text-sm font-medium text-gray-800">Home • 123, Sunshine Apartments, Sector 45, Gurgaon</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
