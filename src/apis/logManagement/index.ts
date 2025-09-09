import { post, del } from '@/utils/request';
import { apiUrl } from '../api.config';
import type * as LOG from './type';

export function getOperationLogClean(data: any) {
  return del(apiUrl.operationLogClean, data);
}

export function getOperationLogDelete(data: any) {
  return del(apiUrl.operationLogDelete, data);
}

export function getOperationLogList(data: LOG.logManagementRequest) {
  return post<any>(apiUrl.operationLogList, data);
}

export function getOperationLogExport(data: any, config: any) {
  return post<any>(apiUrl.operationLogExport, data, config);
}

export function getLoginInfoClean(data: any) {
  return del(apiUrl.loginInfoClean, data);
}

export function getLoginInfoDelete(data: any) {
  return del(apiUrl.loginInfoDelete, data);
}

export function getLoginInfoList(data: LOG.logManagementRequest) {
  return post<any>(apiUrl.loginInfoList, data);
}

export function getLoginInfoExport(data: any, config?: any) {
  return post<any>(apiUrl.loginInfoExport, data, config);
}
