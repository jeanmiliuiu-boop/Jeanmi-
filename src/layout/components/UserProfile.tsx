import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { selectUser, userLogout } from '@/store/userSlice';
import { Dropdown } from 'antd';
import { useNavigate } from 'react-router-dom';
import { LogoutOutlined } from '@ant-design/icons';
import { UserOutlined } from '@ant-design/icons';
import { logoutApi } from '@/apis/cmsuser';

const UserProfile = () => {
  const navigate = useNavigate();
  const { username } = useAppSelector(selectUser);
  const dispatch = useAppDispatch();
  const logout = async () => {
    const res = await logoutApi({});
    if (res.success) {
      dispatch(userLogout());
      navigate('/');
    }
  };

  return (
    <div className="mx-2 cursor-pointer">
      <Dropdown
        menu={{
          items: [
            {
              key: '1',
              label: <span>Profile</span>,
              icon: <UserOutlined />,
              onClick: () => {
                navigate('/profile');
              },
            },
            {
              key: '2',
              label: <span> Log out </span>,
              icon: <LogoutOutlined />,
              onClick: () => {
                logout();
              },
            },
          ],
        }}
        placement="bottomRight"
        arrow
        overlayStyle={{
          width: '120px',
        }}
      >
        <div className="flex items-center">
          <UserOutlined className="text-[20px] text-white" />
          <span className="ml-2 text-white">{username}</span>
        </div>
      </Dropdown>
    </div>
  );
};

export default UserProfile;
