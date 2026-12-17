import { useContext } from 'react'
import { ToastContext } from './ToastContext.ts'

/** `show`, `update` e `dismiss`. Precisa de um `ToastProvider` acima. */
export function useToast() {
  const api = useContext(ToastContext)
  if (!api) throw new Error('useToast precisa de um <ToastProvider> acima.')
  return api
}
