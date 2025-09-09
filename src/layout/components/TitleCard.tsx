import { selectApp } from '@/store/appSlice';
import { useAppSelector } from '@/store/hooks';
import { selectUser } from '@/store/userSlice';
import { Location, useLocation } from 'react-router-dom';
import BreadcrumbList from '../../components/BreadcrumbList';
import breadcrumbListPath, {
  contentCategoryList,
} from '../../components/BreadcrumbList/breadcrumbList';
import { useEffect, useMemo, useState } from 'react';
import _ from 'lodash';
import {
  getActiveMenuObjectWithMenuList,
  handleContentPathPrefix,
  restructureLeftSideMenuList,
} from '@/layout/components/LeftSidebar/utils';

const TitleCard = () => {
  const location = useLocation();
  const [breadData, setBreadData] = useState<any>();
  const [contentCategoryFun, setContentCategoryFun] = useState<any>();
  const { titleCard } = useAppSelector(selectApp);
  const { systemFunctions } = useAppSelector(selectUser);

  const menuList = useMemo(() => {
    return restructureLeftSideMenuList(systemFunctions);
  }, [systemFunctions]);
  const activeObj: any = getActiveMenuObjectWithMenuList(location, menuList);
  console.log('activeObj =', activeObj);

  const activeTitle = activeObj?.name;

  useEffect(() => {
    const list = () => {
      return _.find(breadcrumbListPath, (item: any) => item.path === location.pathname);
    };

    if (handleContentPathPrefix(activeObj?.masterMenuCode)) {
      const data = contentCategoryList({ activeObj });

      setContentCategoryFun(data);
    } else {
      setBreadData(list());
    }
  }, [location.pathname]);

  useEffect(() => {
    if (contentCategoryFun) {
      const list = () => {
        return _.find(contentCategoryFun, (item: any) => item.path === location.pathname);
      };

      setBreadData(list());
    }
  }, [contentCategoryFun]);

  // console.log('breadData= ', breadData);

  return (
    titleCard.hasTitleCard && (
      <div className="px-5 pb-4 flex flex-col justify-between bg-white">
        {/* <h4 className="text-[20px] font-bold ">{t(titleCard.title)}</h4> */}
        <h4 className="text-[20px] font-bold ">{activeTitle}</h4>
        {/* <p className="text-[13px] leading-[20px]">{titleCard.subTitle}</p> */}
        <BreadcrumbList list={breadData?.list} />
      </div>
    )
  );
};

export default TitleCard;
