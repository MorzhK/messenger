import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { axiosMessages } from "../api/axiosMessages.tsx";

export interface IMessage {
    id: string;
    author?: string;
    message: string;
    image?: string;
    dateTime: string;
}

interface IState {
    messages: IMessage[];
    loading: boolean;
    error: string | null;
}

const initialState: IState = {
    messages: [],
    loading: false,
    error: null,
};

export const fetchMessages = createAsyncThunk("app/fetchMessages", async () => {
    const response = await axiosMessages.get("/messages");
    console.log(response.data)
    return response.data;
});

export const sendMessages = createAsyncThunk(
    "app/sendMessage",
    async (
        { author, message, image }: { author?: string; message: string; image?: string },
        { rejectWithValue }
    ) => {
        try {
            const formData = new FormData();
            formData.append("author", author || "Anonymous");
            formData.append("message", message);
            if (image) {
                formData.append("image", image)
            }
            const response = await axiosMessages.post("/messages", formData);
            console.log(formData)
            return response.data;
        } catch (error) {
            return rejectWithValue(error.response?.data?.message || "Failed to send message");
        }
    }
);

const appSlice = createSlice({
    name: "app",
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchMessages.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchMessages.fulfilled, (state, action) => {
                state.loading = false;
                state.messages = action.payload;
            })
            .addCase(fetchMessages.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message || "Failed to fetch messages";
            })
            .addCase(sendMessages.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(sendMessages.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message || "Failed to send messages";
            })
            .addCase(sendMessages.fulfilled, (state, action) => {
                state.loading = false;
                state.messages.push(action.payload);
            });
    },
});

export default appSlice.reducer;