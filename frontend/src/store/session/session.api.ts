import { createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

const API_HOST = process.env.REACT_APP_SERVER_HOST || 'http://localhost:8080';

export const getUserData = createAsyncThunk('getUserData', async (id: any, { getState }) => {
    const user = (getState() as any).session.user.user;
    console.log('user: ', user);
    const res = await axios.get(`${API_HOST}/users/${user.uuid}`, { withCredentials: true });
    const data = await res.data;
    return data;
});

export const SignInService = createAsyncThunk('SignInService', async (body: any, { rejectWithValue }) => {
    try {
        const res = await axios.post(`${API_HOST}/auth/login`, body, { withCredentials: true });
        const data = await res.data;
        return data;
    } catch (error: any) {
        return rejectWithValue(error?.response?.data?.error);
    }
});

export const SignOutService = createAsyncThunk('SignOutService', async () => {
    const res = await axios.get(`${API_HOST}/auth/logout`, { withCredentials: true });
    const data = await res.data;
    return data;
});

export const SignUpService = createAsyncThunk('SignUpService', async (body: any, { rejectWithValue }) => {
    try {
        const res = await axios.post(`${API_HOST}/auth/register`, body, { withCredentials: true });
        const data = await res.data;
        return data;
    } catch (error: any) {
        return rejectWithValue(error?.response?.data?.error);
    }
});
