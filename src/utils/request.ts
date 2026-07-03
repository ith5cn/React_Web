import axios, { type AxiosInstance, type AxiosRequestConfig, type AxiosResponse } from 'axios'
import { message as Message } from 'antd'

export interface Result<T = unknown> {
  code: number
  message: string
  data: T
  total?: number
}

type ResponsePayload<T = unknown> = Partial<Result<T>> & {
  code?: number
  msg?: string
  message?: string
}

const SUCCESS_CODES = [0, 200]

const instance: AxiosInstance = axios.create({
  baseURL: import.meta.env.VITE_APP_BASE_API || '/api',
  timeout: 15000,
  headers: { 'Content-Type': 'application/json;charset=utf-8' },
})

const isResponsePayload = (payload: unknown): payload is ResponsePayload => {
  return typeof payload === 'object' && payload !== null
}

const normalizeMessage = (payload: unknown) => {
  if (!isResponsePayload(payload)) {
    return '服务异常'
  }

  return payload.message || payload.msg || '服务异常'
}

instance.interceptors.request.use((config) => config, (error) => Promise.reject(error))

instance.interceptors.response.use(
  (response: AxiosResponse<unknown>) => {
    if (response.config.responseType === 'blob') {
      return response
    }

    const payload = response.data

    if (!isResponsePayload(payload)) {
      Message.error('服务异常')
      return Promise.reject(new Error('服务异常'))
    }

    if (SUCCESS_CODES.includes(payload.code ?? -1)) {
      if (payload.message === undefined && payload.msg !== undefined) {
        payload.message = payload.msg
      }
      return response
    }

    const errorMessage = normalizeMessage(payload)
    Message.error(errorMessage)
    return Promise.reject(new Error(errorMessage))
  },
  (error: unknown) => {
    if (axios.isAxiosError(error)) {
      Message.error(error.response?.data ? normalizeMessage(error.response.data) : error.message || '网络异常')
      return Promise.reject(error)
    }

    Message.error(error instanceof Error ? error.message : '网络异常')
    return Promise.reject(error)
  },
)

const request = {
  get<T = unknown>(url: string, config?: AxiosRequestConfig): Promise<Result<T>> {
    return instance.get<Result<T>>(url, config).then((res) => res.data)
  },

  post<T = unknown>(url: string, data?: unknown, config?: AxiosRequestConfig): Promise<Result<T>> {
    return instance.post<Result<T>>(url, data, config).then((res) => res.data)
  },

  put<T = unknown>(url: string, data?: unknown, config?: AxiosRequestConfig): Promise<Result<T>> {
    return instance.put<Result<T>>(url, data, config).then((res) => res.data)
  },

  delete<T = unknown>(url: string, config?: AxiosRequestConfig): Promise<Result<T>> {
    return instance.delete<Result<T>>(url, config).then((res) => res.data)
  },

  uploadFile<T = unknown>(url: string, formData: FormData): Promise<Result<T>> {
    return instance
      .post<Result<T>>(url, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      })
      .then((res) => res.data)
  },

  downloadFile(url: string): Promise<Blob> {
    return instance.get<Blob>(url, { responseType: 'blob' }).then((res) => res.data)
  },
}

export default request
