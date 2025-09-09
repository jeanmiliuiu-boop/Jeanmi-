import React from 'react';
import { useTranslation } from 'react-i18next';

interface ProjectProps {
  id: number;
  title: string;
  description: string[];
  imageUrl: string;
}

const ProjectCard: React.FC<ProjectProps> = ({ title, description, imageUrl }) => {
  const { t } = useTranslation();

  return (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-500 transform hover:-translate-y-2 group hover:rotate-1 hover:shadow-indigo-200/50">
      {/* 项目头部 */}
      <div className="h-48 bg-gradient-to-br from-teal-100 to-cyan-100 flex items-center justify-center relative overflow-hidden">
        {/* 半透明遮罩层 - 添加悬停效果 */}
        <div className="absolute inset-0 bg-gradient-to-br from-teal-500/10 to-cyan-500/10 group-hover:opacity-80 transition-opacity duration-500"></div>
        
        {/* 项目标题 */}
        <div className="text-2xl font-bold text-teal-600 z-10">
          {title}
        </div>
      </div>
      
      {/* 项目内容 */}
      <div className="p-5">
        <ul className="text-sm text-gray-600 space-y-2 mb-4">
          {description.map((item, idx) => (
            <li key={idx} className="flex items-start">
              <span className="text-cyan-500 mr-2 mt-0.5">•</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
        
        {/* 查看项目按钮 */}
        <button className="mt-4 w-full bg-gradient-to-r from-teal-500 to-cyan-500 hover:from-teal-600 hover:to-cyan-600 text-white py-3 rounded-xl transition-all duration-300 shadow-md hover:shadow-lg flex items-center justify-center group-hover:scale-[1.02] active:scale-95">
          <span>{t('view_project')}</span>
        </button>
      </div>
    </div>
  );
};

export default ProjectCard;