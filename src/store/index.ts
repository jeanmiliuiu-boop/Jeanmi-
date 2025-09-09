import { configureStore, combineReducers } from '@reduxjs/toolkit';
import { persistStore, persistReducer } from 'redux-persist';
import sessionStorage from 'redux-persist/lib/storage/session';
import userReducer from './userSlice';
import appReducer from './appSlice';

const rootReducer = combineReducers({
  app: appReducer,
  user: userReducer,
});

// 持久化配置
const persistConfig = {
  key: 'root',
  storage: sessionStorage, // session | localStorage
  //   whitelist: ["user"], // 仅持久化 user reducer
};

const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false, // 避免由于使用 Immutable.js 而引发的序列化检查错误
    }),
});
export const persistor = persistStore(store);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
