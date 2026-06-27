
import { countSlice } from '@/features/countSlice/countSlice';
import { authApi } from '@/services/auth';
import { ecommerceApi } from '@/services/ecommerce';
import { uploadApi } from '@/services/uploadApi';
import {configureStore} from '@reduxjs/toolkit'
// import {authApi} from 'services/auth'
// set up the store
export const makeStore = () => {
  return configureStore({
    reducer: {
      count: countSlice.reducer, 
      [uploadApi.reducerPath]: uploadApi.reducer,
      [ecommerceApi.reducerPath]: ecommerceApi.reducer,
      [authApi.reducerPath]: authApi.reducer
    },
    middleware: (getDefaultMiddleware) => 
      getDefaultMiddleware().concat(ecommerceApi.middleware,
      uploadApi.middleware, authApi.middleware)
  }) 
}

// Infer the type of makeStore
export type AppStore = ReturnType<typeof makeStore>
// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<AppStore['getState']>
export type AppDispatch = AppStore['dispatch']