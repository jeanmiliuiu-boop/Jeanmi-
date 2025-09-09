import React from 'react';
import { useTranslation } from 'react-i18next';
import ContactButton from './ContactButton';

interface ProfileSectionProps {
  name: string;
  avatarSrc: string;
}

const ProfileSection: React.FC<ProfileSectionProps> = ({ name, avatarSrc }) => {
  const { t } = useTranslation();

  return (
    <div className="h-80 flex flex-col items-center justify-center bg-gradient-to-r from-teal-600 to-cyan-600 text-white relative overflow-hidden shadow-lg">
      <div className="w-32 h-32 rounded-full bg-white p-1 mb-4 shadow-lg transform hover:scale-105 transition-transform duration-300">
        <img 
          src={avatarSrc} 
          className="w-full h-full object-cover rounded-full" 
          alt={name}
        />
      </div>
      <h1 className="text-4xl font-bold mb-2">{name}</h1>
      <p className="text-xl opacity-90">{t('web_developer')}</p>

      <div className="flex flex-wrap justify-center gap-3 px-4 mt-4">
        <ContactButton type="email" value="3169610488@qq.com" />
        <ContactButton type="telegram" value="@JakeLao" />
        {/* <ContactButton type="phone" value="+86 13250031197" /> */}
      </div>
    </div>
  );
};

export default ProfileSection;