import { createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

const API_HOST = process.env.REACT_APP_SERVER_HOST || 'http://localhost:8080';

export const PublishRideService = createAsyncThunk('PublishRideService', async (body: any, { rejectWithValue, getState }) => {
    console.log('body: ', body);
    const token = (getState() as any).session.user?.token;
    console.log('token: ', token);
    try {
        const res = await axios.post(`${API_HOST}/rides`, body, {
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

export const GetRideService = createAsyncThunk('GetRideService', async (body: any, { getState }) => {
    const { start, end, datetime, seat } = body;
    const token = (getState() as any).session.user?.token;
    const res = await axios.get(`${API_HOST}/rides?start=${start}&end=${end}&datetime=${datetime}&seat=${seat}`, {
        withCredentials: true,
        headers: {
            'Authorization': `Bearer ${token}`
        }
    });
    const data = await res.data;
    return data;
});

export const GetRideDeatilByService = createAsyncThunk('GetRideDeatilByService', async (id: string, { getState }) => {
    const token = (getState() as any).session.user?.token;
    const res = await axios.get(`${API_HOST}/rides/${id}`, {
        withCredentials: true,
        headers: {
            'Authorization': `Bearer ${token}`
        }
    });
    const data = await res.data;
    return data;
});
