import { useContext } from 'react'
import NotificationContext from '../NotificationContext'

export const useNotify = () => useContext(NotificationContext).notify
export const useNotificationValue = () => useContext(NotificationContext).notification