import React from 'react';
import { Button } from 'antd';
import { GlobalOutlined } from '@ant-design/icons';
import { useTranslation } from 'react-i18next';

interface HeaderProps {
  currentLang: string;
  onLanguageChange: (lang: string) => void;
}

const Header: React.FC<HeaderProps> = ({ currentLang, onLanguageChange }) => {
  const { t } = useTranslation();

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-4 py-4 flex justify-between items-center bg-gradient-to-r from-teal-600 to-cyan-600 shadow-lg">
      <div className="flex items-center">
        <span className="text-lg font-bold text-white mr-4">{t('cv')}</span>
      </div>
      
      <div className="flex items-center">
        <Button
          type="text"
          icon={<GlobalOutlined />}
          onClick={() => onLanguageChange(currentLang === 'zh-CN' ? 'en' : 'zh-CN')}
          className="lang-switch-btn"
          style={{
            backgroundColor: 'rgba(255, 255, 255, 0.2)',
            color: 'white',
            borderRadius: '999px',
            width: '75px'
          }}
        >
          {currentLang === 'zh-CN' ? '简' : 'EN'}
        </Button>
      </div>
    </header>
  );
};

export default Header;