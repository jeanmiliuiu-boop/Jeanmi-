const LANG_OBJ = {
  en_US: 'en_US',
  zh_HK: 'zh_HK',
  zh_CN: 'zh_CN',
};

const langShowField = (langCode: string | null, seletLang: string) => {
  return { display: langCode === seletLang ? 'block' : 'none' };
};

export { LANG_OBJ, langShowField };
