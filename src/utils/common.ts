import JSEncrypt from 'jsencrypt';

// 加密
export const Encrypt = (str: string) => {
  const encrypt = new JSEncrypt();
  encrypt.setPublicKey('PUBLIC_KEY');
  return encrypt.encrypt(str);
};

// 解密、
// export const Decrypt = (str: string) => {
//   const decrypt = new JSEncrypt();
//   decrypt.setPrivateKey(PRIVATE_KEY);
//   return decrypt.decrypt(str);
// };
