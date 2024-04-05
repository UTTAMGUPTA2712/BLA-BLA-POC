import { createSlice } from '@reduxjs/toolkit';
import { AddOrUpdateCarService } from './car.api';

interface rideType {
    isLoading: boolean,
    error?: any
}

const initialState: rideType = {
    isLoading: false,
    error: null
};

export const rideSlice = createSlice({
    name: 'ride',
    initialState,
    reducers: {
    },

    extraReducers(builder) {
        builder.addCase(AddOrUpdateCarService.pending, (state: any) => {
            state.isLoading = true;
            state.error = null;
        });
        builder.addCase(AddOrUpdateCarService.fulfilled, (state: any, action) => {
            state.isLoading = false;
            state.error = null;
        });
        builder.addCase(AddOrUpdateCarService.rejected, (state: any, action) => {
            state.isLoading = false;
            state.error = action.payload;
        });
    },
});

export const { } = rideSlice.actions;
export default rideSlice.reducer;
