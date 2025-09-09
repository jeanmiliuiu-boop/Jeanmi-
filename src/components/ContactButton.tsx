import React from 'react';
import { Button, message } from 'antd';
import { MailOutlined, PhoneOutlined, SendOutlined } from '@ant-design/icons';
import { useTranslation } from 'react-i18next';

interface ContactButtonProps {
  type: 'email' | 'phone' | 'telegram';
  value: string;
}

const ContactButton: React.FC<ContactButtonProps> = ({ type, value }) => {
  const { t } = useTranslation();
  
  const copyToClipboard = () => {
    navigator.clipboard.writeText(value)
      .then(() => {
        let successMessage = t('copy_failed');
        if (type === 'email') successMessage = t('copy_email');
        else if (type === 'phone') successMessage = t('copy_phone');
        else if (type === 'telegram') successMessage = t('copy_telegram');
        message.success(successMessage, 3);
      })
      .catch(err => {
        console.error('复制失败:', err);
        message.error(t('copy_failed'), 3);
      });
  };

  const buttonStyle = {
    backgroundColor: 'rgba(255, 255, 255, 0.2)', 
    color: 'white', 
    borderRadius: '999px'
  };

  return (
    <Button
      type="text"
      icon={type === 'email' ? <MailOutlined /> : type === 'phone' ? <PhoneOutlined /> : <SendOutlined />}
      style={buttonStyle}
      onClick={copyToClipboard}
      className="hover:bg-white/30 transition-colors"
    >
      {value}
    </Button>
  );
};

export default ContactButton;