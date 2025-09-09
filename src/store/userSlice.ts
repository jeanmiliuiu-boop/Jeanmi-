import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { RootState } from '.';
import { LoginResult, SystemFunction } from '@/apis/cmsuser/type';
import { PERMISSION_STATUS } from '@/constants';

type userStoreProps = LoginResult;

const initialState: userStoreProps = {
  bypassMfa: false,
  username: '',
  tokenType: '',
  accessToken: '',
  refreshToken: '',
  systemFunctions: [],
  systemActions: [],
  userSubMenuStatus: {
    [PERMISSION_STATUS.read]: false,
    [PERMISSION_STATUS.add]: false,
    [PERMISSION_STATUS.edit]: false,
    [PERMISSION_STATUS.delete]: false,
    [PERMISSION_STATUS.publish]: false,
    [PERMISSION_STATUS.export]: false,
  },
};

export const userSlice = createSlice({
  name: 'user',
  initialState: initialState,
  reducers: {
    userLogin: (state, action: PayloadAction<userStoreProps>) => {
      state.bypassMfa = action.payload.bypassMfa;
      state.username = action.payload.username;
      state.tokenType = action.payload.tokenType;
      state.accessToken = action.payload.accessToken;
      state.refreshToken = action.payload.refreshToken;
      state.systemActions = action.payload.systemActions;
      state.systemFunctions = action.payload.systemFunctions;
    },
    userLogout: (state) => {
      state.bypassMfa = false;
      state.username = '';
      state.accessToken = '';
      state.refreshToken = '';
      state.systemActions = [];
      state.systemFunctions = [];
      sessionStorage.clear();
    },
    upDateFunction: (state, action: PayloadAction<SystemFunction[]>) => {
      state.systemFunctions = action.payload;
    },
    upDateActions: (state, action: PayloadAction<SystemFunction[]>) => {
      state.systemActions = action.payload;
    },
    setUserSubMenuStatus(state, { payload }) {
      const transformedObject = Object.keys(state.userSubMenuStatus).reduce((acc: any, key) => {
        const result = payload.includes(key);
        acc[key] = result;
        return acc;
      }, {});
      state.userSubMenuStatus = transformedObject;
    },
  },
});

export const { userLogin, userLogout, upDateActions, upDateFunction, setUserSubMenuStatus } =
  userSlice.actions;
export const selectUser = (state: RootState) => state.user;
export default userSlice.reducer;

// get data
// const user = useAppSelector(selectUser);

// update data
// const dispatch = useAppDispatch();
// dispatch(setUSer({ name: '111', password: '222' }));
