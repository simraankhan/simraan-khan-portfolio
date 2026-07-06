import { combineReducers, configureStore } from "@reduxjs/toolkit";
import { profileApi } from "./api/profileApi";
import { socialLinkApi } from "./api/socialLinkApi";
import { experienceApi } from "./api/experienceApi";
import { cardApis } from "./api/cardApi";

const reducer = combineReducers({
  [profileApi.reducerPath]: profileApi.reducer,
  [socialLinkApi.reducerPath]: socialLinkApi.reducer,
  [experienceApi.reducerPath]: experienceApi.reducer,
  [cardApis.reducerPath]: cardApis.reducer,
});

const middlewares = [
  profileApi.middleware,
  socialLinkApi.middleware,
  experienceApi.middleware,
  cardApis.middleware,
];

const store = configureStore({
  reducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(middlewares),
});

export default store;

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
