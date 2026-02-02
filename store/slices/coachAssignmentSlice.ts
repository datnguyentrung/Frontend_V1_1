import {
  Response as CoachAssignmentResponse,
  CreateRequest,
  UpdateRequest,
} from "@/types/Operation/CoachAssignmentType";
import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";
import { coachAssignmentService } from "../../services/operation/coachAssignmentService";
import type { RootState } from "../index";

// Define types for coach assignment state
interface CoachAssignmentState {
  assignments: CoachAssignmentResponse[];
  currentAssignment: CoachAssignmentResponse | null;
  isLoading: boolean;
  error: string | null;
  successMessage: string | null;
}

// Initial state
const initialState: CoachAssignmentState = {
  assignments: [],
  currentAssignment: null,
  isLoading: false,
  error: null,
  successMessage: null,
};

// Async thunks
export const fetchCoachAssignments = createAsyncThunk(
  "coachAssignment/fetchAssignments",
  async (userId: string, { rejectWithValue }) => {
    try {
      const response = await coachAssignmentService.getAssignments(userId);
      // console.log("Fetched coach assignments:", response);
      return response;
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.message ||
          error.message ||
          "Không thể lấy danh sách phân công",
      );
    }
  },
);

export const createCoachAssignment = createAsyncThunk(
  "coachAssignment/createAssignment",
  async (createRequest: CreateRequest, { rejectWithValue }) => {
    try {
      const message =
        await coachAssignmentService.createAssignment(createRequest);
      return { message, createRequest };
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.message ||
          error.message ||
          "Không thể tạo phân công",
      );
    }
  },
);

export const updateCoachAssignment = createAsyncThunk(
  "coachAssignment/updateAssignment",
  async (
    {
      assignmentId,
      updateRequest,
    }: { assignmentId: string; updateRequest: UpdateRequest },
    { rejectWithValue },
  ) => {
    try {
      const message = await coachAssignmentService.updateAssignment(
        assignmentId,
        updateRequest,
      );
      return { message, assignmentId, updateRequest };
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.message ||
          error.message ||
          "Không thể cập nhật phân công",
      );
    }
  },
);

export const deleteCoachAssignment = createAsyncThunk(
  "coachAssignment/deleteAssignment",
  async (assignmentId: string, { rejectWithValue }) => {
    try {
      const message =
        await coachAssignmentService.deleteAssignment(assignmentId);
      return { message, assignmentId };
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.message ||
          error.message ||
          "Không thể xóa phân công",
      );
    }
  },
);

// Create slice
const coachAssignmentSlice = createSlice({
  name: "coachAssignment",
  initialState,
  reducers: {
    // Synchronous actions
    clearError: (state) => {
      state.error = null;
    },
    clearSuccessMessage: (state) => {
      state.successMessage = null;
    },
    setCurrentAssignment: (
      state,
      action: PayloadAction<CoachAssignmentResponse | null>,
    ) => {
      state.currentAssignment = action.payload;
    },
    clearAssignments: (state) => {
      state.assignments = [];
      state.currentAssignment = null;
      state.error = null;
      state.successMessage = null;
    },
  },
  extraReducers: (builder) => {
    // Fetch assignments
    builder
      .addCase(fetchCoachAssignments.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchCoachAssignments.fulfilled, (state, action) => {
        state.isLoading = false;
        state.assignments = action.payload;
        state.error = null;
      })
      .addCase(fetchCoachAssignments.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      });

    // Create assignment
    builder
      .addCase(createCoachAssignment.pending, (state) => {
        state.isLoading = true;
        state.error = null;
        state.successMessage = null;
      })
      .addCase(createCoachAssignment.fulfilled, (state, action) => {
        state.isLoading = false;
        state.successMessage = action.payload.message;
        state.error = null;
        // Note: You might want to refetch assignments after creating
      })
      .addCase(createCoachAssignment.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
        state.successMessage = null;
      });

    // Update assignment
    builder
      .addCase(updateCoachAssignment.pending, (state) => {
        state.isLoading = true;
        state.error = null;
        state.successMessage = null;
      })
      .addCase(updateCoachAssignment.fulfilled, (state, action) => {
        state.isLoading = false;
        state.successMessage = action.payload.message;
        state.error = null;
        // Update the assignment in the list if it exists
        const index = state.assignments.findIndex(
          (a) => a.assignmentId === action.payload.assignmentId,
        );
        if (index !== -1) {
          state.assignments[index] = {
            ...state.assignments[index],
            status: action.payload.updateRequest.status,
          };
        }
      })
      .addCase(updateCoachAssignment.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
        state.successMessage = null;
      });

    // Delete assignment
    builder
      .addCase(deleteCoachAssignment.pending, (state) => {
        state.isLoading = true;
        state.error = null;
        state.successMessage = null;
      })
      .addCase(deleteCoachAssignment.fulfilled, (state, action) => {
        state.isLoading = false;
        state.successMessage = action.payload.message;
        state.error = null;
        // Remove the assignment from the list
        state.assignments = state.assignments.filter(
          (a) => a.assignmentId !== action.payload.assignmentId,
        );
        // Clear current assignment if it was deleted
        if (
          state.currentAssignment?.assignmentId === action.payload.assignmentId
        ) {
          state.currentAssignment = null;
        }
      })
      .addCase(deleteCoachAssignment.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
        state.successMessage = null;
      });
  },
});

// Export actions
export const {
  clearError,
  clearSuccessMessage,
  setCurrentAssignment,
  clearAssignments,
} = coachAssignmentSlice.actions;

// Export selectors
export const selectCoachAssignments = (state: RootState) =>
  state.coachAssignment?.assignments ?? [];
export const selectCurrentAssignment = (state: RootState) =>
  state.coachAssignment?.currentAssignment ?? null;
export const selectCoachAssignmentLoading = (state: RootState) =>
  state.coachAssignment?.isLoading ?? false;
export const selectCoachAssignmentError = (state: RootState) =>
  state.coachAssignment?.error ?? null;
export const selectCoachAssignmentSuccessMessage = (state: RootState) =>
  state.coachAssignment?.successMessage ?? null;

// Export reducer
export default coachAssignmentSlice.reducer;
