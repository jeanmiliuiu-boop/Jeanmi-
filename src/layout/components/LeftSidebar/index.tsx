import SvgIcon from '@/components/common/SvgIcon';
import useRefreshEvent from '@/hooks/useRefreshEvent';
import { setBreadcrumbName } from '@/store/appSlice';
import { useAppSelector } from '@/store/hooks';
import { selectUser, setUserSubMenuStatus } from '@/store/userSlice';
import * as Icons from '@ant-design/icons';
import { Layout, Menu, theme } from 'antd';
import _ from 'lodash';
import { useEffect, useMemo, useState } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate, useLocation } from 'react-router-dom';
// import { testSystemData } from './testData';
import logoImage from '@/assets/icons/home.svg';
import {
  getSideMenuSelectedPath,
  webContentItemWithWebInfoKey,
  remakeDisplayMenuList,
  remakeIconDisplayMenuList,
  restructureLeftSideMenuList,
  selectedMenuObjectOpenKeys,
  getActiveMenuObjectWithMenuList,
} from './utils';

type IconName = keyof typeof Icons;
const DynamicIcon = ({ iconName }: { iconName: IconName }) => {
  const IconComponent = Icons[iconName] as React.FC;
  return IconComponent ? <IconComponent /> : null;
};

interface ChildComponentProps {
  collapased: boolean;
  setCollapsed: any;
}

const LeftSidebar = (props: ChildComponentProps) => {
  const { collapased, setCollapsed } = props;
  const {
    token: { colorBgContainer },
  } = theme.useToken();
  const sideStyle: any = {
    background: colorBgContainer,
    // borderRadius: borderRadiusLG,
    backgroundColor: colorBgContainer,
    position: 'relative',
    overflowY: 'auto',
    height: '100%',
  };
  const onRefreshEvent = useRefreshEvent();
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch();
  const { systemFunctions, systemActions } = useAppSelector(selectUser);

  const [openKeys, setOpenKeys] = useState<any>([]);

  const menuList = useMemo(() => {
    return restructureLeftSideMenuList(systemFunctions);
  }, [systemFunctions]);

  const menuObj: any = getActiveMenuObjectWithMenuList(location, menuList);
  console.log('menuObj = ', menuObj);

  useEffect(() => {
    const userSubMenuData = _.filter(systemActions, (item) => item?.parentId === menuObj?.id);

    const impData = _.map(userSubMenuData, (item) => item?.permissionType);

    dispatch(setUserSubMenuStatus(impData));
  }, [menuObj, systemActions]);

  const path = getSideMenuSelectedPath(menuObj);

  // refresh后自动打开选中的menu
  const selectFun = () => {
    //
    selectedMenuObjectOpenKeys(menuList, path, setOpenKeys);
  };

  useEffect(() => {
    selectFun();
  }, []);

  const onOpenChange = (keys: any) => {
    setOpenKeys(keys);
  };

  const changePage = (webInfo: any) => {
    // 有2层结构， common在第一层，election在第二层。
    //跳轉需要對webContent和pageContent做特殊處理，因為path的前綴新增了 /content 或 /page

    // 獲取2層web content內容
    const webContentMenuList = _.find(menuList, (v) => v?.code === 'WEB_CONTENT');
    // 獲取2層page content內容
    const pageContentMenuList = _.find(menuList, (v) => v?.code === 'PAGE_CONTENT');

    // 通过webInfo去获取对应的webContentItem
    const openMenuWebContentItem = webContentItemWithWebInfoKey(webInfo, webContentMenuList);
    // 通过webInfo去获取对应的pageContentItem
    const openMenuPageContentItem = webContentItemWithWebInfoKey(webInfo, pageContentMenuList);
    //获取webContent或pageContent Item
    const tabRelatedContentObject = openMenuWebContentItem || openMenuPageContentItem;
    // 選中的 webContent或 pageContent
    const menuType = tabRelatedContentObject?.menuType;
    const componentCategoryId = tabRelatedContentObject?.componentCategoryId;

    if (menuType || menuType === 0) {
      if (menuType === 1) {
        dispatch(
          setBreadcrumbName(
            `${webInfo.replace(`content/${tabRelatedContentObject?.parentId}/${tabRelatedContentObject?.webInfo}`, tabRelatedContentObject?.name)} List`,
          ),
        );
      } else if (menuType === 0) {
        dispatch(
          setBreadcrumbName(
            `${webInfo.replace(`content/${tabRelatedContentObject?.parentId}/${tabRelatedContentObject?.webInfo}`, tabRelatedContentObject?.name)} Details`,
          ),
        );
      } else {
        dispatch(setBreadcrumbName(''));
      }
      navigate(webInfo, { state: { menuType, componentCategoryId } });
    } else {
      navigate(webInfo);
      dispatch(setBreadcrumbName(''));
    }
  };
  // 重構menulist為Menu顯示的結構
  const menuItems = remakeDisplayMenuList(menuList);

  // remake menu display item icon and redirect url key;
  const menuDisplayItem = (
    item: any,
    webContentkey?: string | null,
    webContentType?: string | null,
  ) => {
    const menuItem = {
      ...item,
      icon: <DynamicIcon iconName={item?.icon} />,
    };
    return webContentkey ? { ...menuItem, key: `${webContentType}/${webContentkey}` } : menuItem;
  };

  const newItems = remakeIconDisplayMenuList(menuItems, menuDisplayItem);
  console.log('========================================================');

  return (
    <Layout.Sider
      breakpoint="lg"
      collapsed={collapased}
      width={256}
      collapsedWidth={65}
      style={sideStyle}
      onBreakpoint={(broken) => {
        setCollapsed(broken);
      }}
    >
     
        <div>
          <img
            src={logoImage}
            alt="home"
            style={{ margin: '0 auto', marginTop: '20px' }}
            className="w-[40px] h-[40px]"
          />
        </div>
   
      <Menu
        mode="inline"
        openKeys={openKeys}
        onOpenChange={onOpenChange}
        onSelect={({ key }) => {
          if (_.some(menuList, (item) => item?.webInfo?.includes(key))) {
            setOpenKeys([]);
          }
        }}
        inlineCollapsed={collapased}
        defaultSelectedKeys={[path]}
        selectedKeys={[path]}
        onClick={(item) => {
          changePage(item?.key);
        }}
        items={newItems}
      />
    </Layout.Sider>
  );
};

export default LeftSidebar;
