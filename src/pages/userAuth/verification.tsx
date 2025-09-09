import React, { useEffect } from 'react';
import { Button, Form, Input } from 'antd';
import { validateCodeApi } from '@/apis/cmsuser';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAppDispatch } from '@/store/hooks';
import { userLogin } from '@/store/userSlice';
import { API_CODE } from '@/config';
import useModalDialog from '@/hooks/useModalDialog';

const Verification: React.FC = () => {
  const dispath = useAppDispatch();
  const location = useLocation();
  const navigate = useNavigate();
  const decryptStr = location.state?.decryptStr as string;
  const { configureModal } = useModalDialog();

  const onFinish = async (values: any) => {
    const res = await validateCodeApi({
      decryptStr,
      code: values.code,
      lang: 'en_US',
    });
    if (res.success) {
      dispath(userLogin(res.result));
      navigate('/home');
    } else if (res.errorCode === API_CODE.INVALID_EMAIL_CODE) {
      console.log('invalid code');
      configureModal({
        type: 'confirm',
        open: true,
        title: 'Invalid email code',
        content: 'You have entered an invalid email code. Please try again.',
        okText: 'Okey',
        onOk: () => {},
      });
    }
  };
  const onCancel = () => {
    navigate(-1);
  };
  useEffect(() => {
    if (!decryptStr) navigate('/login', { replace: true });
  });
  return (
    <div>
      <div className="h-screen flex flex-col items-center justify-center">
        <div className="w-[334px] flex flex-col items-center justify-center">
          <div>
            <span className="text-[38px] leading-[46px] font-[500] text-black opacity-85">
              Please enter the verification code
            </span>
          </div>
          <div className="mt-6">
            <Form
              name="forgot"
              layout="vertical"
              initialValues={{ remember: false }}
              style={{ width: 344 }}
              onFinish={onFinish}
            >
              <div className="mb-[10px]">
                <Form.Item
                  name="code"
                  label="We just sent a code to your registered email"
                  rules={[
                    { required: true, message: 'Please input your Code!' },
                    { max: 50, message: 'Please input valid Code!' },
                  ]}
                >
                  <Input style={{ height: 40 }} placeholder="Please Enter" maxLength={50} />
                </Form.Item>
              </div>
              <Form.Item>
                <div className="flex flex-row ">
                  <Button block onClick={onCancel} className="mr-5" style={{ height: 40 }}>
                    Cancel
                  </Button>
                  <Button block type="primary" htmlType="submit" style={{ height: 40 }}>
                    Confirm
                  </Button>
                </div>
              </Form.Item>
            </Form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Verification;
