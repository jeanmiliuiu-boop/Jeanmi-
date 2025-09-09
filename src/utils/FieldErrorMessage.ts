import { message } from 'antd';

const requiredError = (required: boolean = true) => ({
  required,
  message: 'This field is required!',
});

const emailError: any = {
  type: 'email',
  message: 'Please include an @ in the email address.',
};

const onFinishFailed = () => {
  message.error('You have missed a few required fields. Please fill the mandatory items.');
};
const lengthError = ( max: number) => ({
  max,
  message: `The length must be between 1 and ${max} characters.`,
});

export { requiredError, emailError, onFinishFailed ,lengthError};
