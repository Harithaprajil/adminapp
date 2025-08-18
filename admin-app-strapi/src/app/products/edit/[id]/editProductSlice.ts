import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";
import axios from "axios";

interface EditProductState {
  title: string;
  price: string;
  category: string;
  image: string;
  loading: boolean;
  error: string | null;
}

const initialState: EditProductState = {
  title: "",
  price: "",
  category: "",
  image: "",
  loading: false,
  error: null,
};

// Fetch product by ID
export const fetchProductById = createAsyncThunk(
  "editProduct/fetchById",
  async (id: string,{ rejectWithValue }) => {
        if (!id) {
      return rejectWithValue("No product ID provided.");
    }


    try{
      console.log("Fetching product with ID:", id);
    const response = await axios.get(`http://localhost:1337/api/products/${id}?populate=*`);
    const data = response.data.data;
    if (!data) {
        return rejectWithValue("Product not found.");
      }

    return {
      title: data.title,
      price: data.price.toString(),
      category: data.category.name || "",
      image: data.images?.[0] || "",
    };
  } catch (error:any) {
    console.error("fetchProductById error:", error);
          return rejectWithValue(
        error.response?.status === 404
          ? "Product not found."
          : "Failed to load product details."
      );

  
  }
});

// Update product
export const updateProduct = createAsyncThunk(
  "editProduct/update",
  async ({ id, updatedData }: { id: string; updatedData: any }) => {
    await axios.put(`http://localhost:1337/api/products/${id}`, {data: updatedData});
  }
);

const editProductSlice = createSlice({
  name: "editProduct",
  initialState,
  reducers: {
    updateField(state, action: PayloadAction<{ field: string; value: string }>) {
      (state as any)[action.payload.field] = action.payload.value;
    },
    resetEditState() {
      return initialState;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProductById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchProductById.fulfilled, (state, action) => {
        state.loading = false;
        state.title = action.payload.title;
        state.price = action.payload.price;
        state.category = action.payload.category;
        state.image = action.payload.image;
      })
      .addCase(fetchProductById.rejected, (state,action) => {
        state.loading = false;
        state.error = action.payload as string
        
      })
      .addCase(updateProduct.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateProduct.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(updateProduct.rejected, (state) => {
        state.loading = false;
        state.error = "Failed to update product.";
      });
  },
});

export const { updateField, resetEditState } = editProductSlice.actions;
export default editProductSlice.reducer;
