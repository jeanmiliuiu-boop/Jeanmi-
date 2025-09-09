import { whiteRoutes } from '@/config';
import { useAppSelector } from '@/store/hooks';
import { selectUser } from '@/store/userSlice';

const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const { accessToken } = useAppSelector(selectUser);

  if (!whiteRoutes.includes(window.location.pathname) && (!accessToken || accessToken === '')) {
    window.location.href = './index.html';
    // return <>{children}</>;
  } else if (whiteRoutes.includes(window.location.pathname) && accessToken) {
    window.location.href = './index.html#/auditLog';
    // return <>{children}</>;
  } else {
    return <>{children}</>;
  }
};

export default AuthProvider;
