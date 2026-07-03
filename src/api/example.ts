import request from '@/utils/request'

export interface HealthInfo {
  name: string
  status: string
  timestamp: string
}

export const getHealthInfo = () => {
  return request.get<HealthInfo>('/health')
}
