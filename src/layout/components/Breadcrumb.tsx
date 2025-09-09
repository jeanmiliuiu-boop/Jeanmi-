import { Breadcrumb } from 'antd';
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export default function NyBreadcrumb() {
  // const home = { title: "Home" };
  const items: any = [];
  const location = useLocation();
  const updateBreadcrumb = () => {
    // const paths = location.pathname.split("/").slice(1);
  };

  useEffect(() => {
    updateBreadcrumb();
  }, [location]);

  return <Breadcrumb items={items} className="py-[10px] px-[20px] bg-white"></Breadcrumb>;
}
