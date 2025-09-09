import React from 'react';
import { useTranslation } from 'react-i18next';
import { UserOutlined, ProjectOutlined, BlockOutlined } from '@ant-design/icons';

interface TabNavigationProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const TabNavigation: React.FC<TabNavigationProps> = ({ activeTab, onTabChange }) => {
  const { t } = useTranslation();

  const tabs = [
    {
      key: 'resume',
      icon: UserOutlined,
      label: t('about_me')
    },
    {
      key: 'projects', 
      icon: ProjectOutlined,
      label: t('projects')
    },
    {
      key: 'blockchain',
      icon: BlockOutlined,
      label: t('blockchain')
    }
  ];

  return (
    <div className="flex justify-center mb-8">
      <div className="bg-gray-100 rounded-full p-1 flex flex-wrap justify-center">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            className={`flex items-center px-4 py-2 md:px-6 md:py-3 rounded-full text-xs md:text-sm font-medium transition-all duration-300 ${
              activeTab === tab.key 
                ? 'bg-gradient-to-r from-cyan-500 to-teal-500 text-white shadow-lg' 
                : 'text-gray-600 hover:text-gray-800'
            }`}
            onClick={() => onTabChange(tab.key)}
          >
            <tab.icon className="mr-1 md:mr-2 text-xs md:text-base" />
            <span className="hidden sm:inline">{tab.label}</span>
            <span className="sm:hidden">
              {tab.key === 'resume' ? t('about_me') : 
               tab.key === 'projects' ? t('projects') : 
               t('blockchain')}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default TabNavigation;