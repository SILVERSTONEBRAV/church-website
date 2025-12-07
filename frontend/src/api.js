const API_URL = process.env.NODE_ENV === 'production' ? '' : (process.env.REACT_APP_API_URL || 'http://127.0.0.1:8000');

export default API_URL;
