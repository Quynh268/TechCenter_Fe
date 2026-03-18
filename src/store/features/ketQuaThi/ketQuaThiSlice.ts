import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export interface KetQuaThiState {
  idKetQuaThi: number | null;
}

const initialState: KetQuaThiState = {
  idKetQuaThi: null,
};

const ketQuaThiSlice = createSlice({
  name: "ketQuaThi",
  initialState,
  reducers: {
    setIdKetQuaThi: (state, action: PayloadAction<number | null>) => {
      state.idKetQuaThi = action.payload;
    },
    clearIdKetQuaThi: (state) => {
      state.idKetQuaThi = null;
    },
  },
});

export const { setIdKetQuaThi, clearIdKetQuaThi } = ketQuaThiSlice.actions;
export default ketQuaThiSlice.reducer;
