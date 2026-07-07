import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import axios from 'axios'

// load the list of valid categories so we can show them on error
export const fetchCategories = createAsyncThunk(
  'joke/fetchCategories',
  async () => {
    const res = await axios.get('https://api.chucknorris.io/jokes/categories')
    return res.data // array of strings
  }
)

export const fetchJoke = createAsyncThunk(
  'joke/fetchJoke',
  async (category, { rejectWithValue }) => {
    const trimmed = category.trim().toLowerCase()
    const url = trimmed
      ? `https://api.chucknorris.io/jokes/random?category=${trimmed}`
      : 'https://api.chucknorris.io/jokes/random'

    try {
      const res = await axios.get(url)
      return res.data.value
    } catch (err) {
      // 404 = category doesn't exist
      const message =
        err.response?.status === 404
          ? `No category called "${trimmed}". Try one of these:`
          : 'Something went wrong — please try again.'
      return rejectWithValue(message)
    }
  }
)

const initialState = {
  joke: '',
  error: '',
  loading: false,
  categories: [],
}

const jokeSlice = createSlice({
  name: 'joke',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchJoke.pending, (state) => {
        state.loading = true
        state.error = ''
      })
      .addCase(fetchJoke.fulfilled, (state, action) => {
        state.loading = false
        state.joke = action.payload
        state.error = ''
      })
      .addCase(fetchJoke.rejected, (state, action) => {
        state.loading = false
        state.joke = ''
        state.error = action.payload || 'Something went wrong.'
      })
      .addCase(fetchCategories.fulfilled, (state, action) => {
        state.categories = action.payload
      })
  },
})

export default jokeSlice.reducer