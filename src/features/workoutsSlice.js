
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

const API_URL = 'http://localhost:3001/workouts';

export const fetchWorkouts = createAsyncThunk(
  'workouts/fetchWorkouts',
  async (_, { rejectWithValue }) => {
    try {
      const response = await fetch(API_URL);
      if (!response.ok) {
        throw new Error(`Помилка завантаження: ${response.status}`);
      }
      return await response.json();
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const addWorkout = createAsyncThunk(
  'workouts/addWorkout',
  async (newWorkout, { rejectWithValue }) => {
    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newWorkout),
      });
      if (!response.ok) {
        throw new Error(`Помилка додавання: ${response.status}`);
      }
      return await response.json();
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const deleteWorkout = createAsyncThunk(
  'workouts/deleteWorkout',
  async (id, { rejectWithValue }) => {
    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE',
      });
      if (!response.ok) {
        throw new Error(`Помилка видалення: ${response.status}`);
      }
      return id;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const initialState = {
  items: [],
  status: 'idle',
  error: null,
};

const workoutsSlice = createSlice({
  name: 'workouts',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchWorkouts.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchWorkouts.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = action.payload;
      })
      .addCase(fetchWorkouts.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload || 'Не вдалося завантажити дані';
      })
      .addCase(addWorkout.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(addWorkout.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items.unshift(action.payload);
      })
      .addCase(addWorkout.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload || 'Не вдалося додати тренування';
      })
      .addCase(deleteWorkout.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(deleteWorkout.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = state.items.filter((w) => w.id !== action.payload);
      })
      .addCase(deleteWorkout.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload || 'Не вдалося видалити тренування';
      });
  },
});

export default workoutsSlice.reducer;
