import { toast, type ToastOptions } from 'vue3-toastify'

// Konfigurasi default standar yang bisa dipakai berulang kali
const defaultOptions: ToastOptions = {
  theme: 'light',
  position: 'top-right',
  autoClose: 3000,
  hideProgressBar: false,
  closeButton: true,
  icon: true,
}

// Utilitas ekspor untuk memanggil berbagai jenis toast dengan mudah
export const toastify = {
  success(message: string, options?: ToastOptions) {
    toast.success(message, { ...defaultOptions, ...options })
  },
  error(message: string, options?: ToastOptions) {
    toast.error(message, { ...defaultOptions, ...options })
  },
  info(message: string, options?: ToastOptions) {
    toast.info(message, { ...defaultOptions, ...options })
  },
  warning(message: string, options?: ToastOptions) {
    toast.warning(message, { ...defaultOptions, ...options })
  }
}