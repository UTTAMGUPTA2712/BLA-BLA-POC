import { combineReducers, configureStore } from '@reduxjs/toolkit';
import { thunk } from 'redux-thunk';
import storage from 'redux-persist/lib/storage';
import { persistReducer } from 'redux-persist';

import sessionReducer from './session/session.slice';
import rideReducer from './ride/ride.slice';
import carReducer from './car/car.slice';

const configDetail = {
  key: 'root',
  version: 1,
  storage,
  blacklist: ['ride', 'car']
};

const rootReducer = combineReducers({
  ride: rideReducer,
  car: carReducer,
  session: sessionReducer,
});

const persistReduce = persistReducer(configDetail, rootReducer);

export const store = configureStore({
  reducer: persistReduce,
  middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(thunk)
});

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
