import { post } from '@/utils/request';
import { apiUrl } from '../api.config';
export function getUserTypeList(data:any) {
  return post<any>(apiUrl.userTypeList, data);
}

