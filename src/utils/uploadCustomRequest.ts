import { getUploadImage } from '@/apis/builder';

const uploadCustomRequest = async ({ file, onSuccess, onError }: any) => {
  const formData = new FormData();

  const blob = new Blob(
    [
      JSON.stringify({
        lang: 'en_US',
        type: 'Center',
      }),
    ],
    { type: 'application/json' },
  );
  formData.append('dto', blob);
  formData.append('file', file);
  try {
    const res = await getUploadImage(formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    if (res.errorCode === '0000') {
      onSuccess(res?.result || file.uid, file);
    } else {
      onError('error', file);
    }
  } catch (err) {
    console.log(err);
  }
};

export default uploadCustomRequest;
