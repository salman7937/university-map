"use client";
import React, { useEffect, useRef } from 'react';

export type ToastType = 'error' | 'warning' | 'success' | 'info';

interface ToastProps {
  message: string;
  type: ToastType;
  onClose: () => void;
}

const ICONS: Record<ToastType, string> = {
  error:   '🛑',
  warning: '⚠️',
  success: '✅',
  info:    '📡',
};

const COLORS: Record<ToastType, string> = {
  error:   '#dc2626',
  warning: '#d97706',
  success: '#16a34a',
  info:    '#2563eb',
};

export default function Toast({ message, type, onClose }: ToastProps) {
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    // har naye message par fresh timer shuru hoga
    const timer = setTimeout(() => onCloseRef.current(), 5000);
    return () => clearTimeout(timer);
  }, [message]); // message change hone par reset hoga — type nahi

  return (
    <div style={{
      position: 'fixed',
      bottom: 80,
      left: '50%',
      transform: 'translateX(-50%)',
      zIndex: 9999,
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      padding: '12px 20px',
      borderRadius: 14,
      boxShadow: '0 8px 32px rgba(0,0,0,0.25)',
      backgroundColor: COLORS[type],
      color: '#fff',
      fontWeight: 600,
      fontSize: 14,
      maxWidth: '90vw',
      minWidth: 280,
    }}>
      <span style={{ fontSize: 20 }}>{ICONS[type]}</span>
      <span style={{ flex: 1 }}>{message}</span>
      <button
        onClick={onClose}
        style={{ background: 'none', border: 'none', color: '#fff', fontSize: 18, cursor: 'pointer', opacity: 0.8, padding: '0 4px' }}
      >×</button>
    </div>
  );
}
