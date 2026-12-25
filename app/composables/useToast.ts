import { useUiStore } from '../stores/ui'
import type { ToastMessage } from '../types'

export const useToast = () => {
  const ui = useUiStore()
  const show = (message: string, type: ToastMessage['type'] = 'success') => {
    ui.pushToast(type, message)
  }
  return { show }
}