import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  user: null
}

export const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    setUserDetails: (state, action) => {
      // console.log("user Details",action.payload);
      state.user = action.payload // Add this if you want to store user details in the state
    }
  },
})

export const { setUserDetails } = userSlice.actions

export default userSlice.reducer
