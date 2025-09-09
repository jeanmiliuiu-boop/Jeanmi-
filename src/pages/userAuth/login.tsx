import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';

import logoImage from '@/assets/头像.jpg';

// 导入类型
import { Project } from '@/types';

// 导入组件
import Header from '@/components/Header';
import ProfileSection from '@/components/ProfileSection';
import ResumeSection from '@/components/ResumeSection';
import ProjectsGrid from '@/components/ProjectsGrid';
import BlockchainSection from '@/components/BlockchainSection';
import AIChatBot from '@/components/AIChatBot';
import TabNavigation from '@/components/TabNavigation';

// 项目数据
const projectsData: Project[] = [
  { 
    id: 1, 
    title: 'West Kowloon', 
    description: [
      'West Kowloon Cultural District App', 
      '- Development', 
      '- Instagram AR Effect'
    ], 
    imageUrl: '/placeholder1.png' 
  },
  { 
    id: 2, 
    title: 'Discovery Bay', 
    description: [
      'Discovery Bay Fantastic Easter 2021', 
      '- Leader', 
      '- Treasure hunt map'
    ], 
    imageUrl: '/placeholder2.png' 
  },
  { 
    id: 3, 
    title: 'Metro HK', 
    description: [
      'Metro HK Fiesta 2020', 
      '- AR photos with singers', 
      '- Ticket photos with singers'
    ], 
    imageUrl: '/placeholder3.png' 
  },
  { 
    id: 4, 
    title: 'Shanghai Street', 
    description: [
      'Shanghai Street 618', 
      '- Facebook, Instagram AR Effect', 
      '- Pedestrians interaction'
    ], 
    imageUrl: '/placeholder4.png' 
  }
];

const Portfolio: React.FC = () => {
  const { t, i18n } = useTranslation();
  const [currentLang, setCurrentLang] = useState('en');
  const [activeTab, setActiveTab] = useState('resume');

  // 语言变更处理
  useEffect(() => {
    i18n.changeLanguage(currentLang);
  }, [currentLang, i18n]);

  const handleLanguageChange = (value: string) => {
    setCurrentLang(value);
  };

  return (
    <div className="bg-gradient-to-br from-teal-50 via-cyan-50 to-blue-50 relative pt-16 min-h-screen">
      {/* 头部导航 */}
      <Header 
        currentLang={currentLang} 
        onLanguageChange={handleLanguageChange} 
      />

      {/* 个人资料部分 */}
      <ProfileSection 
        name="Jeanmi Liu" 
        avatarSrc={logoImage} 
      />

      {/* 主要内容区域 */}
      <div className="container mx-auto px-3 sm:px-4 py-6 sm:py-10">
        {/* 自定义Tab切换区域 */}
        <div className="bg-white rounded-2xl shadow-xl p-4 sm:p-6 md:p-8">
          {/* Tab导航 */}
          <TabNavigation activeTab={activeTab} onTabChange={setActiveTab} />

          {/* Tab内容 */}
          <div className="transition-all duration-300">
            {activeTab === 'resume' && (
              <ResumeSection />
            )}
            {activeTab === 'projects' && (
              <ProjectsGrid projects={projectsData} />
            )}
            {activeTab === 'blockchain' && (
              <BlockchainSection />
            )}
          </div>
        </div>
      </div>

      {/* AI客服机器人 */}
      {/* <AIChatBot key={currentLang} /> */}
    </div>
  );
};

export default Portfolio;