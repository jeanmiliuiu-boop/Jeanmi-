import { message } from 'antd';

const savedSuccessfully = (res: { errorCode: string }, callback: () => void) => {
  if (res?.errorCode === '0000') {
    message.success('Saved successfully');
    callback();
  }
};

export default savedSuccessfully;
