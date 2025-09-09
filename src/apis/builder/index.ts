import { del, post, put, get } from '@/utils/request';
import { apiUrl } from '../api.config';
import type * as BUILDER from './type';

export function getSystemFunctionMenuApi(data: BUILDER.SystemFunctionMenuParams) {
  return post<any>(apiUrl.systemFunctionMenu, data);
}
export function getUploadImage(data: any, config: any) {
  return post<any>(apiUrl.uploadImage, data, config);
}
