import { ApiBaseParams } from '@/types/api.type';

export interface DefaultTableParams extends ApiBaseParams {
  startRow?: number;
  maxRows?: number;
  sortField?: string;
  sortType?: 'asc' | 'desc';
  searchLabels?: Object;
  criteriaMap: Object;
}

export interface GlobalLanguage {
  id: number;
  langCode: string;
  name: string;
  isDefault: boolean;
  displayOrder: number;
  updatedTime: string;
}
