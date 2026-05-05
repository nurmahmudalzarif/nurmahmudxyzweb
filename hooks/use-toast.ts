import { useState } from "react";

type ToastProps = {
  title?: string;
  description?: string;
  duration?: number;
};

// `ToastProps`-এর সাথে `id` যোগ করে নতুন টাইপ তৈরি করা হলো
type Toast = ToastProps & { id: string };

export function useToast() {
  const [toasts, setToasts] = useState<Toast[]>([]); // ToastProps -> Toast

  const toast = (props: ToastProps) => {
    const id = Math.random().toString(36).substring(2, 9); // ইউনিক আইডি তৈরি
    const newToast: Toast = { ...props, id }; // id সহ toast তৈরি করা হলো
    setToasts((prevToasts) => [...prevToasts, newToast]);

    // অটো-রিমুভ সিস্টেম
    setTimeout(() => {
      setToasts((prevToasts) => prevToasts.filter((toast) => toast.id !== id));
    }, props.duration || 3000);

    return id;
  };

  return { toast, toasts };
}
