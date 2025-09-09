import { del, post, put, get } from '@/utils/request';
import { apiUrl } from '../api.config';
import type * as USER from './type';
import { ApiBaseParams, ApiBaseResponse } from '@/types/api.type';
import { DefaultTableParams } from '../main';

export function loginApi(data: any, config: any) {
  return post<any>(apiUrl.login, data, config);
}

export function logoutApi(data: any) {
  return post<any>(apiUrl.logout, data);
}

export function getPublickKeyApi(data: any) {
  return post<any>(apiUrl.authPublicKey, data);
}

export function getUserInfoApi(data: USER.UserInfoParams) {
  return post<USER.UserInfoResponse>(apiUrl.userDetail, data);
}

export function validateCodeApi(data: USER.ValidateCodeParams) {
  return post<USER.ValidateCodeResponse>(apiUrl.validateCode, data);
}

export function forgotSendEmailApi(data: USER.SendEmailParams) {
  return post<USER.SendEmailResponse>(apiUrl.forgotSendEmail, data);
}

export function forgotResetPasswordApi(data: USER.ResetPasswordParams) {
  return post<USER.ResetPasswordResponse>(apiUrl.forgotResetPassword, data);
}

export function changePasswordApi(data: USER.ChangePasswordParams) {
  return post<USER.ChangePasswordResponse>(apiUrl.changePassword, data);
}

export function getSystemUserListApi(data: USER.SystemUserListParams) {
  return post<USER.SystemUserListResponse>(apiUrl.systemUserList, data);
}

export function createSystemUserApi(data: USER.SystemUserCreateParams) {
  return post<USER.SystemUserCreateResponse>(apiUrl.createSystemUser, data);
}

export function updateSystemUserApi(data: USER.SystemUserUpdateParams) {
  return put<USER.SystemUserUpdateResponse>(apiUrl.updateSystemUser, data);
}

export function deleteSystemUserApi(data: USER.SystemUserDeleteParams) {
  return del<USER.SystemUserDeleteResponse>(apiUrl.deleteSystemUser, data);
}

export function getSystemRoleListApi(data: USER.SystemRoleListParams) {
  return post<USER.SystemRoleListResponse>(apiUrl.systemRoleList, data);
}

export function createSystemRoleApi(data: USER.SystemRoleCreateParams) {
  return post<USER.SystemRoleCreateResponse>(apiUrl.createSystemRole, data);
}

export function updateSystemRoleApi(data: USER.SystemRoleUpdateParams) {
  return put<USER.SystemRoleUpdateResponse>(apiUrl.updateSystemRole, data);
}

export function deleteSystemRoleApi(data: USER.SystemRoleDeleteParams) {
  return del<USER.SystemRoleDeleteResponse>(apiUrl.deleteSystemRole, data);
}

export function getSystemRoleInfoApi(data: USER.SystemRoleInfoParams) {
  return post<USER.SystemRoleInfoResponse>(apiUrl.systemRoleInfo, data);
}

export function getSystemFunctionList(data: USER.SystemFunctionListParams) {
  return post<USER.SystemFunctionListResponse>(apiUrl.systiemFunctionList, data);
}

export function getLanguageList(data: ApiBaseParams) {
  return post<USER.LanguageListResponse>(apiUrl.languageList, data);
}

export function getSystemUserUnlock(data: any) {
  return put<any>(apiUrl.systemUserUnlock, data);
}

export function getSystemGroupDelete(data: any) {
  return del<any>(apiUrl.systemGroupDelete, data);
}

export function getSystemGroupList(data: DefaultTableParams) {
  return post<USER.GroupListResponse>(apiUrl.systemGroupList, data);
}

export function getSystemGroupDetail(data: any) {
  return post<any>(apiUrl.systemGroupDetail, data);
}

export function getSystemGroupCreate(data: any) {
  return post<any>(apiUrl.systemGroupCreate, data);
}

export function getSystemGroupUpdate(data: any) {
  return put<any>(apiUrl.systemGroupUpdate, data);
}

export function getSystemGroupRemoveUsers(data: any) {
  return put<any>(apiUrl.systemGroupRemoveUsers, data);
}

export function getSystemGroupAddUsers(data: any) {
  return put<any>(apiUrl.systemGroupAddUsers, data);
}

export function getSystemGroupUsers(params: any, data: any) {
  return post<any>(`/systemGroup/users/${params?.isOption}/${params?.groupId}`, data);
}

export function getUserProfileAPI() {
  return post<USER.UserProfileResponse>(apiUrl.userProfile);
}
export function updateUserProfileAPI(data: USER.UserProfileUpdateParams) {
  return put<USER.UserProfileUpdateResponse>(apiUrl.userProfileUpdate, data);
}
