import MyFooter from './MyFooter';
import NavBackCard from '@/components/NavBackCard';

const PageContent = ({ children }: { children: React.ReactNode }) => {
  return (
    <div
      className="w-full"
      style={{
        borderRadius: '8px',
        overflow: 'auto',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        overflowX: 'hidden',
        justifyContent: 'space-between',
      }}
    >
      <div className="mt-5 px-5">
        <NavBackCard />
        {children}
      </div>
      {/* <div style={{ flex: 1 }} /> */}
      <MyFooter />
    </div>
  );
};

export default PageContent;
