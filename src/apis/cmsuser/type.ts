import { ApiBaseParams, ApiBaseResponse } from '@/types/api.type';
import { DefaultTableParams, GlobalLanguage } from '../main';

export interface LoginParams extends ApiBaseParams {
  username: string;
  password: string;
}
export interface SystemFunction {
  id: string;
  code: string;
  name: string;
  type: number;
  isDisplay: boolean;
  parentId: string;
  icon: string | null;
  webInfo: string;
  permissionType: string | null;
  displayOrder: number;
  menuType: number | null;
  children?: any[];
}
export interface FunctionItem {
  id: string;
  code: string;
  name: string;
  type: number;
  isDisplay: boolean;
  parentId: string;
  icon: string | null;
  webInfo: string | null;
  permissionType: string | null;
  displayOrder: number;
  isSelect: boolean;
  children: FunctionItem[];
}
export interface SystemAction {
  id: string;
  code: string;
  name: string;
  type: number;
  isDisplay: boolean;
  parentId: string;
  icon: string | null;
  webInfo: string | null;
  permissionType: string | null;
  displayOrder: number;
  menuType: number | null;
}

export interface LoginResult {
  bypassMfa: boolean;
  decryptStr?: string;
  username: string;
  tokenType: string;
  accessToken: string;
  refreshToken: string;
  systemFunctions: SystemFunction[];
  systemActions: SystemAction[];
  userSubMenuStatus?: any;
}

export interface LoginResponse extends ApiBaseResponse<LoginResult> {}

export interface UserDetail {
  id: number;
  username: string;
  password?: string;
  mobile: string;
  email: string;
  roleId?: number;
  status?: number;
  groupIds: number[];
}

export interface UserInfoParams extends ApiBaseParams {
  id: number;
}

export interface UserInfoResponse extends ApiBaseResponse<UserDetail> {}

export interface ValidateCodeParams extends ApiBaseParams {
  decryptStr: string;
  code: string;
}

export interface ValidateCodeResponse extends ApiBaseResponse<LoginResult> {}
export interface SendEmailParams extends ApiBaseParams {
  email: string;
}

export interface SendEmailResponse extends ApiBaseResponse<null> {}

export interface ResetPasswordParams extends ApiBaseParams {
  password: string;
  decryptStr: string;
}

export interface ResetPasswordResponse extends ApiBaseResponse<null> {}

export interface ChangePasswordParams extends ApiBaseParams {
  username: string;
  oldPassword: string;
  newPassword: string;
}

export interface ChangePasswordResponse extends ApiBaseResponse<null> {}

// account management
export type SystemUserListSearchLabels = {
  email: string;
  username: string;
};
export type SystemUserListCriteriaMap = {};
export interface SystemUserListParams extends DefaultTableParams {}

export interface SystemUserListItem {
  id: number;
  username: string;
  roleName: string;
  email: string;
  status: number;
  loginError: number;
  lastUpdatedTime: string;
}

export interface SystemUserListResponse extends ApiBaseResponse<SystemUserListItem[]> {}

export type SystemRoleListSearchLabels = {};
export type SystemRoleListCriteriaMap = {};
export interface SystemRoleListParams extends DefaultTableParams {}
export interface SystemRole {
  id: number;
  type: number;
  name: string;
  users: string;
  lastUpdatedTime: string;
}
export interface SystemRoleListResponse extends ApiBaseResponse<SystemRole[]> {}

export interface SystemUserCreateParams extends ApiBaseParams {
  systemRoleId: number;
  username: string;
  mobile: string;
  email: string;
  status: number;
  systemGroupIds: number[];
}

export interface SystemUserCreateResponse extends ApiBaseResponse<null> {}

export interface SystemUserUpdateParams extends ApiBaseParams {
  id: number;
  systemRoleId: number;
  username: string;
  email: string;
  status: number;
  mobile: string;
  password?: string;
  systemGroupIds: number[];
}

export interface SystemUserUpdateResponse extends ApiBaseResponse<null> {}

export interface SystemUserDeleteParams extends ApiBaseParams {
  ids: any[];
}

export interface SystemUserDeleteResponse extends ApiBaseResponse<null> {}

export interface SystemRoleCreateParams extends ApiBaseParams {
  name: string;
  type: number;
  systemFunctionIds: number[];
}

export interface SystemRoleCreateResponse extends ApiBaseResponse<null> {}

export interface SystemRoleUpdateParams extends ApiBaseParams {
  id: number;
  name: string;
  type: number;
  systemFunctionIds: number[];
}

export interface SystemRoleUpdateResponse extends ApiBaseResponse<null> {}

export interface SystemRoleDeleteParams extends ApiBaseParams {
  ids: number[];
}

export interface SystemRoleDeleteResponse extends ApiBaseResponse<null> {}

export interface SystemRoleInfoParams extends ApiBaseParams {
  id: number;
}
export interface SystemRoleInfo {
  code: string;
  id: number;
  name: string;
  systemFunctionIds: number[];
  type: number | null;
}

export interface SystemRoleInfoResponse extends ApiBaseResponse<SystemRoleInfo> {}

export interface SystemFunctionListParams extends ApiBaseParams {}
export interface SystemFunctionListResponse extends ApiBaseResponse<FunctionItem[]> {}

export interface LanguageListResponse extends ApiBaseResponse<GlobalLanguage[]> {}

// Group
export interface Group {
  id: number;
  groupName: string;
  users: string;
  createdTime: string;
  lastUpdatedTime: string;
}
export interface GroupListResponse extends ApiBaseResponse<Group[]> {}

// Profile
export interface UserProfile {
  id: number;
  username: string;
  password: string;
  email: string;
  mobile: string;
  groupIds: number[];
}

export interface UserProfileResponse extends ApiBaseResponse<UserProfile> {}
export interface UserProfileUpdateParams extends ApiBaseParams {
  username: string;
  email: string;
  mobile: string;
  password?: string;
}
export interface UserProfileUpdateResponse extends ApiBaseResponse<null> {}
