import { createSlice } from '@reduxjs/toolkit';
import { PublishRideService, GetRideService, GetRideDeatilByService } from './ride.api';
import { clear } from 'console';

interface rideType {
    ride: any,
    isLoading: boolean,
    error?: string,
    message?: string
    currentRide?: any,
}

const initialState: rideType = {
    ride: null,
    isLoading: false,
    error: undefined,
    currentRide: undefined,
    message: undefined
};

export const rideSlice = createSlice({
    name: 'ride',
    initialState,
    reducers: {
        clearMessage: (state) => {
            state.message = undefined;
        }
    },

    extraReducers(builder) {
        builder.addCase(PublishRideService.pending, (state: any) => {
            state.isLoading = true;
            state.error = null;
        });
        builder.addCase(PublishRideService.fulfilled, (state: any) => {
            state.isLoading = false;
            state.error = null;
            state.message = 'Ride published successfully';
        });
        builder.addCase(PublishRideService.rejected, (state: any, action) => {
            state.isLoading = false;
            state.error = action.payload;
        });

        builder.addCase(GetRideService.pending, (state: any) => {
            state.isLoading = true;
            state.error = null;
        });
        builder.addCase(GetRideService.fulfilled, (state: any, action) => {
            state.isLoading = false;
            state.error = null;
            state.ride = action.payload.rows;
        });
        builder.addCase(GetRideService.rejected, (state: any, action) => {
            state.isLoading = false;
            state.error = action.payload;
        });

        builder.addCase(GetRideDeatilByService.pending, (state: any) => {
            state.isLoading = true;
            state.error = null;
        });
        builder.addCase(GetRideDeatilByService.fulfilled, (state: any, action) => {
            state.isLoading = false;
            state.error = null;
            state.currentRide = action.payload;
        });
        builder.addCase(GetRideDeatilByService.rejected, (state: any, action) => {
            state.isLoading = false;
            state.error = action.payload;
        });
    },
});

export const { clearMessage } = rideSlice.actions;
export default rideSlice.reducer;
