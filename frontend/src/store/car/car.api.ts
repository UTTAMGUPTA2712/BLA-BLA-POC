import { createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

const API_HOST = process.env.REACT_APP_SERVER_HOST || 'http://localhost:8080';

export const AddOrUpdateCarService = createAsyncThunk('PublishRideService', async (body: any, { rejectWithValue, getState }) => {
    const token = (getState() as any).session.user?.token;
    try {
        const res = await axios.post(`${API_HOST}/cars`, body, {
            withCredentials: true,
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });
        const data = await res.data;
        return data;
    } catch (error: any) {
        return rejectWithValue(error?.response?.data?.error);
    }
});
