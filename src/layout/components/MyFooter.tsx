import { Layout } from 'antd';

const MyFooter = () => {
  return (
    <>
      <Layout.Footer style={{ textAlign: 'center', padding: '20px 50px' }}>
        <span className="text-[14px]">Rader ©{new Date().getFullYear()} Created by *** </span>
      </Layout.Footer>
    </>
  );
};

export default MyFooter;
