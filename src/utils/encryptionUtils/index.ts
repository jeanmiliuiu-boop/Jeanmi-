import forge from 'node-forge';

let PUBLIC_KEY_BASE64_STRING: string;

function setPublickKeyBase64String(publicKey: string) {
  PUBLIC_KEY_BASE64_STRING = publicKey;
}

function getPublickKeyBase64String() {
  return PUBLIC_KEY_BASE64_STRING;
}

const encryptDataWithString = async (string: any) => {
  const publicKeyAll =
    '-----BEGIN PUBLIC KEY-----\n' + PUBLIC_KEY_BASE64_STRING + '\n-----END PUBLIC KEY-----';
  const publicKey = forge.pki.publicKeyFromPem(publicKeyAll);
  const buffer = forge.util.createBuffer(string, 'utf8');
  const bytes = buffer.getBytes();
  const pubencryptedText = forge.util.encode64(
    publicKey.encrypt(bytes, 'RSA-OAEP', {
      md: forge.md.sha256.create(),
      mgf1: {
        md: forge.md.sha1.create(),
      },
    }),
  );
  return pubencryptedText;
};

export { setPublickKeyBase64String, getPublickKeyBase64String, encryptDataWithString };
