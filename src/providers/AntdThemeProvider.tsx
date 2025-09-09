import { PropsWithChildren } from 'react';
import { ConfigProvider } from 'antd';
import type { ThemeConfig } from 'antd';

const theme: ThemeConfig = {
  token: {
    // 全局
    fontSize: 15, // 全局字体大小
    colorPrimary: '#06b6d4', // 主题色 - 青色
    colorLink: '#06b6d4', // 链接色 - 青色

    borderRadius: 5, // 全局默认边框圆角
  },
  components: {
    /* 这里是你的组件 token */
    Layout: {
      headerBg: '#1A76FF',
      colorBgLayout: '#F5F7F9',
    },

    Menu: {
      itemSelectedBg: '#E6F7FF',
      itemBorderRadius: 5,
    },
  },
};

const AntdThemeProvider = ({ children }: PropsWithChildren) => {
  return <ConfigProvider theme={theme}>{children}</ConfigProvider>;
};

export default AntdThemeProvider;
