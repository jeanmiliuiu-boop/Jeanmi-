import { SystemFunction } from '@/apis/cmsuser/type';
import _ from 'lodash';
import { Dispatch } from 'react';
import { Location } from 'react-router-dom';

// remake web content key for web content management to get contentType

const handleContentPathPrefix = (menuItemCode: string) => {
  let pathPrefix;
  if (menuItemCode === 'WEB_CONTENT') {
    pathPrefix = 'content';
  } else if (menuItemCode === 'PAGE_CONTENT') {
    pathPrefix = 'page';
  }
  return pathPrefix;
};

// 获取当前选中item对应的path，用于对side menu选中的当前item显示highlight状态
const getSideMenuSelectedPath = (menuObj: any) => {
  // 用于判断前两层的side menu数据，区分webContent里面的common item和其他普通结构
  const prefixPath = handleContentPathPrefix(menuObj?.masterMenuCode);

  // 判断第三层side menu的election数据；
  const result = prefixPath
    ? `${prefixPath}/${menuObj?.parentId}/${menuObj?.webInfo}`
    : menuObj?.webInfo;
  return result;
};

// 通过当前location的path从systemsFunction获取对应的functionItem - 用于 sideMenu和titleCard
// 获取menu item的最上层masterMenuItem (WEB_CONTENT / PAGE_CONTENT)
const getActiveMenuObjectWithMenuList = (location: Location<any>, menuList: any) => {
  const pathName = location.pathname;

  // 第三层
  const level3Match = _.find(menuList, (level1Item: any) => {
    const prefixPath = handleContentPathPrefix(level1Item.code);
    return _.find(level1Item?.children, (level2Item: any) =>
      _.find(level2Item?.children, (level3Item: any) => {
        if (prefixPath) {
          return _.includes(
            `${pathName}/`,
            `/${prefixPath}/${level2Item.webInfo}/${level3Item.webInfo}/`,
          );
        }
        return _.includes(`${pathName}/`, `/${level2Item.webInfo}/${level3Item.webInfo}/`);
      }),
    );
  });

  if (level3Match) {
    const level2Match = _.find(level3Match?.children, (level2Item: any) =>
      _.find(level2Item?.children, (level3Item: any) => {
        const prefixPath = handleContentPathPrefix(level3Item.masterMenuCode);
        if (prefixPath) {
          return _.includes(
            `${pathName}/`,
            `/${prefixPath}/${level2Item.webInfo}/${level3Item.webInfo}/`,
          );
        }
        return _.includes(`${pathName}/`, `/${level2Item.webInfo}/${level3Item.webInfo}/`);
      }),
    );

    if (level2Match) {
      return _.find(level2Match?.children, (level3Item: any) => {
        const prefixPath = handleContentPathPrefix(level3Item.masterMenuCode);
        if (prefixPath) {
          return _.includes(
            `${pathName}/`,
            `/${prefixPath}/${level2Match.webInfo}/${level3Item.webInfo}/`,
          );
        }
        return _.includes(`${pathName}/`, `/${level2Match.webInfo}/${level3Item.webInfo}/`);
      });
    }
  }

  // 第二层
  const level2Match = _.find(menuList, (level1Item: any) => {
    const prefixPath = handleContentPathPrefix(level1Item.code);
    if (prefixPath) {
      return _.find(level1Item?.children, (level2Item: any) =>
        _.includes(`${pathName}/`, `/${prefixPath}/${level2Item?.parentId}/${level2Item.webInfo}/`),
      );
    }
    return _.find(level1Item?.children, (level2Item: any) =>
      _.includes(`${pathName}/`, `/${level2Item?.webInfo}/`),
    );
  });

  if (level2Match) {
    return _.find(level2Match?.children, (level2Item: any) => {
      const prefixPath = handleContentPathPrefix(level2Item.masterMenuCode);
      if (prefixPath) {
        return _.includes(
          `${pathName}/`,
          `/${prefixPath}/${level2Item?.parentId}/${level2Item.webInfo}/`,
        );
      }
      return _.includes(`${pathName}/`, `/${level2Item.webInfo}/`);
    });
  }

  // 第一层
  return _.find(menuList, (level1Item: any) =>
    _.includes(`${pathName}/`, `/${level1Item?.webInfo}/`),
  );
};

const selectedMenuObjectOpenKeys = (menuList: any[], path: string, setOpenKeys: Dispatch<any>) => {
  _.forEach(menuList, (levelOneItem) => {
    if (levelOneItem?.children?.length > 0) {
      _.forEach(levelOneItem?.children, (levelTwoItem: any) => {
        //web content page需要打开2层menu
        if (levelTwoItem?.children?.length > 0) {
          _.forEach(levelTwoItem?.children, (levelThreeItem: any) => {
            const prefixPath = handleContentPathPrefix(levelThreeItem?.masterMenuCode);
            const electionWebPath = prefixPath
              ? `${prefixPath}/${levelThreeItem?.parentId}/${levelThreeItem?.webInfo}`
              : levelThreeItem?.webInfo;
            //用path去做选中menuItem的判定
            if (electionWebPath === path) {
              setOpenKeys([`${levelOneItem.id}`, `${prefixPath}/${levelTwoItem.id}`]);
            }
          });
        } else {
          const webPath = levelTwoItem?.webInfo;
          //用path去做选中menuItem的判定
          const prefixPath = handleContentPathPrefix(levelTwoItem?.masterMenuCode);

          if (
            (_.includes(path, `${prefixPath}/${levelTwoItem?.parentId}`) &&
              `${prefixPath}/${levelTwoItem?.parentId}/${webPath}` === path) ||
            webPath === path
          ) {
            setOpenKeys([`${levelOneItem.id}`]);
          }
        }
      });
    }
  });
};

// =======================================================
// restructure Menu List Items
// =======================================================

// update systemfunction list to three structure menu list;
const restructureLeftSideMenuList = (systemFunctions: SystemFunction[]) => {
  const menuListOne = _.filter(systemFunctions, (item) => item.parentId === '0');
  const menuListTwo = _.filter(systemFunctions, (item) => item.parentId !== '0');

  const menuLevelOne = _.map(menuListOne, (levelOneMenu) => {
    const menuLevelTwo = _.map(
      _.filter(menuListTwo, (levelTwoMenu) => {
        return levelOneMenu?.id === levelTwoMenu?.parentId;
      }),
      (item) => {
        const menuLevelThree = _.map(
          _.filter(menuListTwo, (levelThreeMenu) => {
            return levelThreeMenu?.parentId === item?.id;
          }),
          (levelThreeMenu) => {
            return { ...levelThreeMenu, masterMenuCode: levelOneMenu?.code };
          },
        );

        if (item.menuType === 0) {
          return { ...item, masterMenuCode: levelOneMenu?.code, icon: 'FileOutlined' };
        }
        if (item.menuType === 1) {
          return { ...item, masterMenuCode: levelOneMenu?.code, icon: 'ProfileOutlined' };
        }

        return menuLevelThree?.length > 0
          ? { ...item, masterMenuCode: levelOneMenu?.code, children: menuLevelThree }
          : { ...item, masterMenuCode: levelOneMenu?.code };
      },
    );

    return {
      ...levelOneMenu,
      masterMenuCode: null,
      children: menuLevelTwo,
    };
  });
  return menuLevelOne;
};

const getItem = ({ id, label, key, icon, children, code, menuType }: any) => {
  return {
    id,
    key,
    icon,
    children,
    label,
    code,
    menuType,
  };
};

// remake display object structure menu structure ,currently support three level menu;
const remakeDisplayMenuList = (menuList: any[]) => {
  const items = _.map(menuList, (levelOneMenu) => {
    if (levelOneMenu?.children?.length) {
      return getItem({
        id: levelOneMenu?.id,
        label: levelOneMenu.name,
        code: levelOneMenu.code,
        key: levelOneMenu.id,
        menuType: levelOneMenu.menuType,
        // icon: <DynamicIcon iconName={levelOneMenu.icon as any} />,
        icon: levelOneMenu.icon,
        children: _.map(levelOneMenu?.children, (levelTwoMenu) => {
          if (levelTwoMenu?.children?.length >= 0) {
            return getItem({
              id: levelTwoMenu?.id,
              code: levelTwoMenu.code,
              label: levelTwoMenu.name,
              key: levelTwoMenu.webInfo,
              menuType: levelTwoMenu.menuType,
              // icon: <DynamicIcon iconName={levelTwoMenu.icon as any} />,
              icon: levelTwoMenu.icon,
              children: _.map(levelTwoMenu?.children, (levelThreeMenu) => {
                return getItem({
                  id: levelThreeMenu?.id,
                  code: levelThreeMenu.code,
                  label: levelThreeMenu.name,
                  key: levelTwoMenu.webInfo + '/' + levelThreeMenu.webInfo,
                  menuType: levelThreeMenu.menuType,
                  // icon: <DynamicIcon iconName={levelThreeMenu.icon as any} />,
                  icon: levelThreeMenu.icon,
                });
              }),
            });
          } else {
            return getItem({
              id: levelTwoMenu?.id,
              code: levelTwoMenu.code,
              label: levelTwoMenu.name,
              key:
                levelOneMenu?.code === 'WEB_CONTENT'
                  ? `${levelTwoMenu?.parentId}/${levelTwoMenu.webInfo}`
                  : levelTwoMenu.webInfo,
              menuType: levelTwoMenu.menuType,
              // icon: <DynamicIcon iconName={levelTwoMenu.icon as any} />,
              icon: levelTwoMenu.icon,
            });
          }
        }),
      });
    } else {
      return getItem({
        id: levelOneMenu?.id,
        code: levelOneMenu.code,
        label: levelOneMenu.name,
        key: levelOneMenu.webInfo,
        menuType: levelOneMenu.menuType,
        // icon: <DynamicIcon iconName={levelOneMenu.icon as any} />,
        icon: levelOneMenu.icon,
      });
    }
  });
  return items;
};

// get web content items contentType (electionX/contentType => contentType)
const remakeWebContentKey = (key: string) => {
  const arr = key?.split('/');
  return arr[arr?.length - 1];
};

// remake web conetnt menu structure and update menu items icons
const remakeIconDisplayMenuList = (menuItems: any[], menuDisplayItem: any) => {
  const newData = menuItems.map((levelOneChild: any) => {
    if (levelOneChild.code === 'WEB_CONTENT' || levelOneChild.code === 'PAGE_CONTENT') {
      //get path prefix
      const pathPrefix = handleContentPathPrefix(levelOneChild.code);

      const newChildren = levelOneChild?.children?.map((levelTwoChild: any) => {
        if (levelTwoChild?.children?.length >= 0) {
          const childrenLevelThree = levelTwoChild?.children?.map((levelThreeChild: any) => {
            return menuDisplayItem(levelThreeChild, levelThreeChild.key, pathPrefix);
          });
          //[Web Content] level three menu structure
          return {
            ...menuDisplayItem(levelTwoChild, levelTwoChild.key, pathPrefix),
            children: childrenLevelThree,
          };
        } else {
          //[Web Content] level two menu structure
          return menuDisplayItem(levelTwoChild, levelTwoChild?.key, pathPrefix);
        }
      });
      //[Web Content] level one menu structure
      return menuDisplayItem({ ...levelOneChild, children: newChildren });
    }
    //[Others] level one menu structure
    return menuDisplayItem(levelOneChild);
  });

  const filterData = _.filter(newData, (v) => v.key);
  return filterData;
};

// 在跳转页面时使用，通过webInfoKey来查找对应的menuItem
const webContentItemWithWebInfoKey = (webInfo: string, webContentMenuList: any) => {
  // 先尝试在第二层查找
  const level2Match = _.find(webContentMenuList?.children, (level1Item: any) =>
    _.find(
      level1Item?.children,
      (level2Item: any) =>
        `${handleContentPathPrefix(level1Item?.masterMenuCode)}/${level1Item.webInfo}/${level2Item.webInfo}` ===
        webInfo,
    ),
  );
  if (level2Match) {
    return _.find(
      level2Match.children,
      (level2Item: any) =>
        `${handleContentPathPrefix(level2Item?.masterMenuCode)}/${level2Match.webInfo}/${level2Item.webInfo}` ===
        webInfo,
    );
  }
  // 如果第二层没找到，查找第一层
  return _.find(
    webContentMenuList?.children,
    (level1Item: any) =>
      `${handleContentPathPrefix(level1Item?.masterMenuCode)}/${level1Item?.parentId}/${level1Item.webInfo}` ===
      webInfo,
  );
};

export {
  handleContentPathPrefix,
  getSideMenuSelectedPath,
  getActiveMenuObjectWithMenuList,
  selectedMenuObjectOpenKeys,
  remakeWebContentKey,
  restructureLeftSideMenuList,
  remakeDisplayMenuList,
  remakeIconDisplayMenuList,
  webContentItemWithWebInfoKey,
};
