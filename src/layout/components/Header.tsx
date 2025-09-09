import { Layout, Button } from 'antd';
import { MenuFoldOutlined, MenuUnfoldOutlined } from '@ant-design/icons';
import UserProfile from './UserProfile';
// import { useTranslation } from "react-i18next";
// import SvgIcon from "@/components/common/SvgIcon";
import { useEffect } from 'react';
import { getLanguageList } from '@/apis/cmsuser';
import { useAppDispatch } from '@/store/hooks';
import { setLangData } from '@/store/appSlice';

interface ChildComponentProps {
  collapased: boolean;
  setCollapsed: (collapsed: boolean) => void;
}
const MyHeader = (props: ChildComponentProps) => {
  const { collapased, setCollapsed } = props;
  // const { i18n } = useTranslation();
  // const onSwitchLanguage = () => i18n.changeLanguage();
  const dispath = useAppDispatch();

  const getSystemFunction = async () => {
    const res = await getLanguageList({ lang: 'en_US' });
    const data = res.result;
    if (data) {
      dispath(setLangData(data));
    }
  };

  useEffect(() => {
    getSystemFunction();
  }, []);
  return (
    <Layout.Header
      className="flex flex-row items-center justify-between"
      style={{ height: 48, padding: 0, justifyContent: 'space-between' }}
    >
      <Button
        type="text"
        icon={collapased ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
        onClick={() => {
    
          setCollapsed(!collapased)}}
        style={{
          fontSize: '16px',
          width: 64,
          height: 64,
          color: '#fff',
        }}
      />
      <div className="mr-4 flex flex-row items-center">
        <UserProfile />
        {/* <Button
          type="text"
          shape="circle"
          icon={<SvgIcon name="Language" />}
          onClick={onSwitchLanguage}
        ></Button> */}
      </div>
    </Layout.Header>
  );
};

export default MyHeader;
