import { post,put,del} from '@/utils/request';
import { apiUrl } from '../api.config';
// import type * as LOG from './type';
export function getAppUserList(data:any) {
  return post<any>(apiUrl.appUserList, data);
}
export function getAppUserDetail(data:any) {
  return post<any>(apiUrl.appUserDetail, data);
}
export function createAppUser(data:any) {
  return post<any>(apiUrl.appUserCreate, data);
}
export function updateAppUser(data:any) {
  return put<any>(apiUrl.appUserUpdate, data);
}
export function deleteAppUser(data:any) {
  return del<any>(apiUrl.appUserDelete, data);
}
export function unlockAppUser(data:any) {
  return post<any>(apiUrl.appUserUnlock, data);
}
