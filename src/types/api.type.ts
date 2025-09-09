export interface ApiBaseParams {
  lang?: 'zh_HK' | 'en_US' | 'zh_CN';
}
export interface ApiBaseResponse<T> {
  success: boolean;
  result: T;
  errorCode: string;
  errorMessage: string;
  totalRows?: number;
  exts?: any;
}
