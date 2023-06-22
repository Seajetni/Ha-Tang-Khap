import { configureStore } from '@reduxjs/toolkit';
import { persistStore, persistReducer, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER } from 'redux-persist';
import storage from 'redux-persist/lib/storage';
import cartReducer from './cartReducer';
import { FLUSH } from 'redux-persist/es/constants';


const persistConfig = {
  key: 'root',
  version: 1,
  storage: storage,
};

const persistedReducer = persistReducer(persistConfig, cartReducer);

export const store = configureStore({
  reducer: {
    cart: persistedReducer,
  },

  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware ({
        serializableCheck : {
            ignoreActions: [FLUSH, REHYDRATE, PAUSE , PERSIST, PURGE, REGISTER]
        }
    })
});



export const persistor = persistStore(store);
