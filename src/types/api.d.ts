declare namespace API {
  /** Global API response shape used by src/utils/request.ts. */
  export interface Response<T = unknown> {
    code: number
    message?: string
    msg?: string
    data: T
    total?: number
  }

  export interface PageParams {
    pageSize?: number
    current?: number
    [key: string]: unknown
  }
}
