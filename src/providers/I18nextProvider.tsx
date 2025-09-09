import { I18nextProvider } from 'react-i18next';
import i18n from '@/locales/i18n';
import { PropsWithChildren } from 'react';

const CustomI18nextProvider = ({ children }: PropsWithChildren) => {
  return <I18nextProvider i18n={i18n}>{children}</I18nextProvider>;
};

export default CustomI18nextProvider;
