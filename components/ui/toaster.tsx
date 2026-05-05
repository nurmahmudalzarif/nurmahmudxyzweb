"use client";

import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { Button } from "./button";

export function Toaster() {
  const [toasts, setToasts] = useState<any[]>([]);

  // Listen for toast events
  useEffect(() => {
    const handleToast = (event: CustomEvent) => {
      const toast = event.detail;
      setToasts((prev) => [...prev, toast]);
      
      // Auto dismiss
      setTimeout(() => {
        setToasts((prev) => prev.filter(t => t.id !== toast.id));
      }, toast.duration || 3000);
    };

    window.addEventListener('toast' as any, handleToast as any);
    return () => window.removeEventListener('toast' as any, handleToast as any);
  }, []);

  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-0 right-0 p-4 z-50 flex flex-col gap-2">
      {toasts.map((toast) => (
        <div 
          key={toast.id}
          className="bg-background border rounded-lg shadow-lg p-4 max-w-md flex items-start gap-3 animate-in slide-in-from-bottom-5"
        >
          <div className="flex-1">
            {toast.title && <h3 className="font-medium">{toast.title}</h3>}
            {toast.description && <p className="text-sm text-muted-foreground">{toast.description}</p>}
          </div>
          <Button 
            variant="ghost" 
            size="icon" 
            className="h-6 w-6" 
            onClick={() => setToasts((prev) => prev.filter(t => t.id !== toast.id))}
          >
            <X className="h-4 w-4" />
          </Button>
        </div>
      ))}
    </div>
  );
}