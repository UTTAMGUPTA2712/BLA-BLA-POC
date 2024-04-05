import axios from 'axios';
const API_HOST = process.env.REACT_APP_SERVER_HOST || 'http://localhost:8080';

export const BookRideService = async (token: string, booking: any) => await axios.post(`${API_HOST}/bookings`, booking, {
    withCredentials: true,
    headers: {
        'Authorization': `Bearer ${token}`
    }
});
