import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { RootState } from '.';
import { GlobalLanguage } from '@/apis/main';

export interface TitleCardProps {
  hasTitleCard: boolean;
  title: string;
  subTitle: string;
}

export interface ModalConfig {
  type?: 'info' | 'warning' | 'error' | 'confirm';
  open: boolean;
  title?: string;
  content?: string;
  backBtn?: boolean;
  onOk?: () => void;
  onCancel?: () => void;
  okText?: string;
  cancelText?: string;
}

export interface NavBackCardProps {
  hasNavBackCard: boolean;
  title?: string;
  link?: string;
}

interface AppStoreProps {
  language: 'en' | 'cn';
  activeMenu: string;
  modalConfig: ModalConfig;
  titleCard: TitleCardProps;
  navBackCard: NavBackCardProps;
  breadcrumbName: string;
  langData: GlobalLanguage[];
}

const initialState: AppStoreProps = {
  language: 'en',
  activeMenu: '/auditLog',

  modalConfig: {
    open: false,
    title: '',
    content: '',
    backBtn: false,
    onOk: () => {},
    onCancel: () => {},
    okText: 'Confirm',
    cancelText: 'Cancel',
  },

  titleCard: {
    hasTitleCard: true,
    title: 'report_analytics',
    subTitle:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus odio sapien, blandit eu mauris ultrices, consectetur faucibus erat. Aliquam mollis velit eros, quis fermentum nisi venenatis vitae. ',
  },

  navBackCard: {
    hasNavBackCard: false,
    title: 'Navigate Back',
    link: '',
  },

  breadcrumbName: '',
  langData: localStorage.getItem('langData')
    ? JSON.parse(localStorage.getItem('langData') || '[]')
    : [],
};




const appSlice = createSlice({
  name: 'app',
  initialState: initialState,
  reducers: {
    setTitleCard: (state, action: PayloadAction<TitleCardProps>) => {
      state.titleCard.hasTitleCard = action.payload.hasTitleCard;
      state.titleCard.title = action.payload.title;
      state.titleCard.subTitle = action.payload.subTitle ?? '';
    },
    setNavBackCard: (state, action: PayloadAction<NavBackCardProps>) => {
      state.navBackCard.hasNavBackCard = action.payload.hasNavBackCard;
      state.navBackCard.title = action.payload.title ?? '';
      state.navBackCard.link = action.payload.link ?? '';
    },
    updateActiveMenu: (state, action: PayloadAction<string>) => {
      state.activeMenu = action.payload;
    },
    changeLanguage: (state, action: PayloadAction<'en' | 'cn'>) => {
      state.language = action.payload;
    },
    setModalConfig: (state, action: PayloadAction<ModalConfig>) => {
      state.modalConfig = {
        ...state.modalConfig,
        ...action.payload,
      };
    },
    setBreadcrumbName: (state, action: PayloadAction<any>) => {
      state.breadcrumbName = action?.payload;
    },
    setLangData: (state, action: PayloadAction<any>) => {
      localStorage.setItem('langData', JSON.stringify(action?.payload));
      state.langData = action?.payload;
    },
  },
});

export const {
  setNavBackCard,
  setTitleCard,
  updateActiveMenu,
  changeLanguage,
  setModalConfig,
  setBreadcrumbName,
  setLangData,
} = appSlice.actions;
export const selectApp = (state: RootState) => state.app;
export const selectLangData = (state: RootState) => state.app.langData;
export default appSlice.reducer;
