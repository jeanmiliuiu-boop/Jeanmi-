import React from 'react';
import { useTranslation } from 'react-i18next';

const ResumeSection: React.FC = () => {
  const { t } = useTranslation();

  return (
    <div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* 个人简介 */}
        <div className="space-y-6">
          <div>
            <h3 className="text-xl font-semibold text-teal-600 mb-4">
              {t('personal_profile')}
            </h3>
            <p className="text-gray-600 leading-relaxed text-sm md:text-base">
              {t('profile_description')}
            </p>
          </div>

          {/* 技能 */}
          <div>
            <h3 className="text-xl font-semibold text-teal-600 mb-3">
              {t('skills')}
            </h3>
            <div className="grid grid-cols-2 gap-3">
              {['React', 'Vue','React Native', 'TypeScript','Ionic','AWS','Solidity','A-Frame','AR.js'].map((skill) => (
                <span
                  key={skill}
                  className="bg-gradient-to-r from-teal-100 to-cyan-100 text-teal-700 px-3 py-1 rounded-full text-sm font-medium"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* 工作经历 */}
        <div className="space-y-6">
          <div>
            <h3 className="text-xl font-semibold text-teal-600 mb-3">
              {t('work_experience')}
            </h3>
            <div className="space-y-4">
              <div className="border-l-4 border-teal-500 pl-4">
                <h4 className="font-semibold text-gray-800">{t('web_developer')}</h4>
                <p className="text-sm text-gray-500">{t('company_cherrypicks')} • 2021.05 - 2025.08</p>
                <p className="text-sm text-gray-600 mt-1">{t('job_description')}</p>
              </div>
            </div>
          </div>

          {/* 教育背景 */}
          <div>
            <h3 className="text-xl font-semibold text-teal-600 mb-3">
              {t('education')}
            </h3>
            <div className="border-l-4 border-blue-500 pl-4">
              <h4 className="font-semibold text-gray-800">{t('education_major')}</h4>
              <p className="text-sm text-gray-500">{t('education_school')}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResumeSection;