export const apiUrl = {
  login: '/login',
  logout: '/logout',
  userDetail: '/systemUser/detail',
  validateCode: '/auth/validateCode',
  authPublicKey: '/auth/publicKey',

  forgotSendEmail: '/auth/forgotPassword/sendEmail',
  forgotResetPassword: '/auth/forgotPassword/update',
  changePassword: '/auth/changePassword',

  systemUserList: '/systemUser/list',
  createSystemUser: '/systemUser/create',
  updateSystemUser: '/systemUser/update',
  deleteSystemUser: '/systemUser/delete',
  systemUserUnlock: '/systemUser/unlock',

  systemRoleList: '/systemRole/list',
  createSystemRole: '/systemRole/create',
  updateSystemRole: '/systemRole/update',
  deleteSystemRole: '/systemRole/delete',
  systemRoleInfo: '/systemRole/detail',
  systiemFunctionList: '/systemFunction/list',

  contentbuilderList: '/contentType/list',
  contentbuilderDetail: '/contentType/detail',
  createContentbuilder: '/contentType/create',
  updateContentbuilder: '/contentType/update',
  deleteContentbuilder: '/contentType/delete',
  componentBuilderReorder: '/contentType/reorder',
  contentFieldTypeOption: '/contentType/elementType/option',
  contentTypeCategoryOption: '/contentType/category/option',

  groupContentList: '/component/group/list',
  groupContentDetail: '/component/group/detail',
  createGroupContent: '/component/group/create',
  updateGroupContent: '/component/group/update',
  // deleteGroupContent: '/component/group/delete',
  // groupContentReorder: '/component/group/reorder',
  // groupContentFieldTypeOption: '/component/group/elementType/option',

  componentList: '/component/list',
  componentDetail: '/component/detail',
  componentCreate: '/component/create',
  componentUpdate: '/component/update',
  componentDelete: '/component/delete',
  componentReorder: '/component/reorder',
  componentElementTypeOption: '/component/elementType/option',

  systemFunctionMenu: '/systemFunction/menu',

  memberList: '/member/list',
  memberDetail: '/member/detail',
  createMember: '/member/create',
  updateMember: '/member/update',
  deleteMember: '/member/delete',
  memberExport: '/member/export',

  languageList: '/language/list',

  operationLogList: '/operationLog/list',
  operationLogDelete: '/operationLog/delete',
  operationLogClean: '/operationLog/clean',
  operationLogExport: '/operationLog/export',

  loginInfoList: '/loginInfo/list',
  loginInfoDelete: '/loginInfo/delete',
  loginInfoClean: '/loginInfo/clean',
  loginInfoExport: '/loginInfo/export',

  pushList: '/push/list',
  pushDelete: '/push/delete',
  pushDetail: '/push/detail',
  pushCreate: '/push/create',
  pushUpdate: '/push/update',

  uploadImage: '/upload/image',

  menuDelete: '/menu/delete',
  menuSave: '/menu/save',
  menuList: '/menu/list',
  menuDetails: '/menu/details',
  menuAdd: '/menu/add',
  menuPage: '/menu/getPage',

  //  /systemGroup/users/{isOption}/{groupId}
  systemGroupDelete: '/systemGroup/delete',
  systemGroupList: '/systemGroup/list',
  systemGroupDetail: '/systemGroup/detail',
  systemGroupCreate: '/systemGroup/create',
  systemGroupUpdate: '/systemGroup/update',
  systemGroupRemoveUsers: '/systemGroup/removeUsers',
  systemGroupAddUsers: '/systemGroup/addUsers',

  userProfile: '/systemUser/myProfile/detail',
  userProfileUpdate: '/systemUser/myProfile/update',

  //app user
  appUserList: '/appUser/list',
  appUserDetail: '/appUser/detail',
  appUserCreate: '/appUser/create',
  appUserUpdate: '/appUser/update',
  appUserDelete: '/appUser/delete',
  appUserUnlock: '/appUser/unlock',
  // option api 
  userTypeList :'/option/userType/list',
};
