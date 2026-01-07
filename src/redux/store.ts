import { createStore } from "redux"
import { composeWithDevTools } from "redux-devtools-extension"
import rootReducer from "./rootReducer"

const store = createStore(rootReducer, composeWithDevTools())

export default store

// store.ts
// import { configureStore } from '@reduxjs/toolkit'
// import todoReducer from './todos/reducer'
// import filterReducer from './filters/reducer'

// export const store = configureStore({
//   reducer: {
//     todos: todoReducer,
//     filters: filterReducer,
//   },
//   devTools: true, // DevTools automatically enabled
// })

// // TypeScript types
// export type RootState = ReturnType<typeof store.getState>
// export type AppDispatch = typeof store.dispatch


