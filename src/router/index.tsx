import { createHashRouter } from 'react-router-dom';
import Login from '@/pages/userAuth/login';
import Error from '@/pages/notFound';
import ROUTE_PATHS from './path';
const router = createHashRouter([
  {
    path: ROUTE_PATHS.root,
    Component: Login,
  },
  {
    path: '*',
    Component: Error,
  },
]);

export default router;
