const token = sessionStorage.getItem('token');
const userId = sessionStorage.getItem('userId');
console.log(import.meta.env.VITE_BASE_API_URL);

const uploadProps = {
  action: import.meta.env.VITE_BASE_API_URL + 'upload/image',
  headers: {
    'x-Auth': token,
    'x-Auth-id': userId,
  },
};

export default uploadProps;
