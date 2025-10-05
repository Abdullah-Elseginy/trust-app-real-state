import {createSlice} from '@reduxjs/toolkit';
// import Axios, {APIS} from '../../utils/Axios';
// ========================== Helpers ========================
type InitailStateTypes = {
  token: string;
  count: number;
};
const initialState: InitailStateTypes = {
  token: '',
  count: 0,
};

// ==============================================================

const authSlice = createSlice({
  name: 'auth',
  initialState: initialState,
  reducers: {
    countPlusandmunus: (state, action) => {
      switch (action.payload) {
        case 'plus':
          return {...state, count: state.count + 1};
        case 'munus':
          return {...state, count: state.count - 1};
        default:
          return state;
      }
    },
  },
  // extraReducers: builder => {
  //   builder;
  // },
});

export const {countPlusandmunus} = authSlice.actions;
export default authSlice.reducer;
