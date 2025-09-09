import { useState } from 'react';
import MyHeader from './components/Header';
import LeftSideBar from './components/LeftSidebar';
import PageContent from './components/PageContent';
import MyBreadcrumb from './components/Breadcrumb';
import { Layout } from 'antd';
import TitleCard from '@/layout/components/TitleCard';
import { Outlet } from 'react-router-dom';
import { useAuthGuard } from '@/hooks/useAuthGuard';

const MainLayout = () => {
  useAuthGuard();
  const [collapsed, setCollapsed] = useState(false);

  return (
    <Layout className="w-screen h-screen">
      <MyHeader collapased={collapsed} setCollapsed={setCollapsed} />
      <Layout hasSider>
        <LeftSideBar collapased={collapsed} setCollapsed={setCollapsed} />
        <Layout>
          <MyBreadcrumb />
          <TitleCard />
          <PageContent>
            <Outlet />
          </PageContent>
        </Layout>
      </Layout>
    </Layout>
  );
};

export default MainLayout;
