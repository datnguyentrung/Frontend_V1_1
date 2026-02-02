import { AttendanceStatus } from "@/enums/CoreEnums";
import { EvaluationStatus } from "@/enums/OperationEnums";
import { studentAttendanceService } from "@/services/operation/studentAttendanceService";
import {
  UpdateEvaluationRequest,
  UpdateStatusRequest,
} from "@/types/Operation/StudentAttendanceType";
import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";

// Define types
export interface Student {
  id: string;
  name: string;
  studentId: string;
  status: "present" | "absent" | "late" | "excused";
}

export interface AttendanceSession {
  id: string;
  classId: string;
  className: string;
  date: string;
  students: Student[];
  isCompleted: boolean;
}

export interface AttendanceState {
  sessions: AttendanceSession[];
  currentSession: AttendanceSession | null;
  isLoading: boolean;
  error: string | null;
  filters: {
    dateRange: { start: string | null; end: string | null };
    status: string | null;
    classId: string | null;
  };
}

// Initial state
const initialState: AttendanceState = {
  sessions: [],
  currentSession: null,
  isLoading: false,
  error: null,
  filters: {
    dateRange: { start: null, end: null },
    status: null,
    classId: null,
  },
};

// Async thunks
export const fetchAttendanceSessions = createAsyncThunk(
  "attendance/fetchSessions",
  async (
    filters: { classId?: string; dateRange?: { start: string; end: string } },
    { rejectWithValue },
  ) => {
    try {
      // Replace with your actual API call
      // const response = await attendanceService.getSessions(filters);

      // Mock response
      const mockSessions: AttendanceSession[] = [
        {
          id: "1",
          classId: "101",
          className: "Mathematics 10A",
          date: "2026-01-27",
          students: [
            {
              id: "1",
              name: "Nguyễn Văn A",
              studentId: "SV001",
              status: "present",
            },
            {
              id: "2",
              name: "Trần Thị B",
              studentId: "SV002",
              status: "absent",
            },
          ],
          isCompleted: false,
        },
      ];

      return mockSessions;
    } catch (error: any) {
      return rejectWithValue(
        error.message || "Failed to fetch attendance sessions",
      );
    }
  },
);

export const createAttendanceSession = createAsyncThunk(
  "attendance/createSession",
  async (sessionData: Omit<AttendanceSession, "id">, { rejectWithValue }) => {
    try {
      // Replace with your actual API call
      // const response = await attendanceService.createSession(sessionData);

      // Mock response
      const newSession: AttendanceSession = {
        ...sessionData,
        id: Date.now().toString(),
      };

      return newSession;
    } catch (error: any) {
      return rejectWithValue(
        error.message || "Failed to create attendance session",
      );
    }
  },
);

export const updateAttendanceStatus = createAsyncThunk(
  "attendance/updateStatus",
  async (
    {
      sessionId,
      studentId,
      status,
    }: { sessionId: string; studentId: string; status: Student["status"] },
    { rejectWithValue },
  ) => {
    try {
      // Replace with your actual API call
      // const response = await attendanceService.updateStatus(sessionId, studentId, status);

      return { sessionId, studentId, status };
    } catch (error: any) {
      return rejectWithValue(
        error.message || "Failed to update attendance status",
      );
    }
  },
);

export const completeAttendanceSession = createAsyncThunk(
  "attendance/completeSession",
  async (sessionId: string, { rejectWithValue }) => {
    try {
      // Replace with your actual API call
      // await attendanceService.completeSession(sessionId);

      return sessionId;
    } catch (error: any) {
      return rejectWithValue(
        error.message || "Failed to complete attendance session",
      );
    }
  },
);

export const updateAttendanceStatusAction = createAsyncThunk(
  "attendance/updateAttendanceStatus",
  async (
    {
      attendanceId,
      studentId,
      attendanceStatus,
      checkInTime,
    }: {
      attendanceId?: string;
      studentId: string;
      attendanceStatus: AttendanceStatus;
      checkInTime?: string | Date;
    },
    { rejectWithValue },
  ) => {
    try {
      if (attendanceId) {
        const request: UpdateStatusRequest = {
          attendanceStatus,
          checkInTime: typeof checkInTime === "string"
            ? checkInTime
            : checkInTime
            ? checkInTime.toISOString()
            : null,
        };
        await studentAttendanceService.updateAttendanceStatus(
          attendanceId,
          request,
        );
      }
      return { studentId, attendanceStatus };
    } catch (error: any) {
      return rejectWithValue(
        error.message || "Failed to update attendance status",
      );
    }
  },
);

export const updateAttendanceEvaluationAction = createAsyncThunk(
  "attendance/updateAttendanceEvaluation",
  async (
    {
      attendanceId,
      studentId,
      evaluationStatus,
      note,
    }: {
      attendanceId?: string;
      studentId: string;
      evaluationStatus?: EvaluationStatus | null;
      note?: string | null;
    },
    { rejectWithValue },
  ) => {
    try {
      if (attendanceId) {
        const request: UpdateEvaluationRequest = {
          evaluationStatus,
          note,
        };
        await studentAttendanceService.updateAttendanceEvaluation(
          attendanceId,
          request,
        );
      }
      return { studentId, evaluationStatus, note };
    } catch (error: any) {
      return rejectWithValue(
        error.message || "Failed to update attendance evaluation",
      );
    }
  },
);

// Create slice
const attendanceSlice = createSlice({
  name: "attendance",
  initialState,
  reducers: {
    // Synchronous actions
    setCurrentSession: (
      state,
      action: PayloadAction<AttendanceSession | null>,
    ) => {
      state.currentSession = action.payload;
    },
    clearError: (state) => {
      state.error = null;
    },
    setFilters: (
      state,
      action: PayloadAction<Partial<AttendanceState["filters"]>>,
    ) => {
      state.filters = { ...state.filters, ...action.payload };
    },
    clearFilters: (state) => {
      state.filters = {
        dateRange: { start: null, end: null },
        status: null,
        classId: null,
      };
    },
    updateStudentStatusLocally: (
      state,
      action: PayloadAction<{
        sessionId: string;
        studentId: string;
        status: Student["status"];
      }>,
    ) => {
      const session = state.sessions.find(
        (s) => s.id === action.payload.sessionId,
      );
      if (session) {
        const student = session.students.find(
          (s) => s.id === action.payload.studentId,
        );
        if (student) {
          student.status = action.payload.status;
        }
      }

      if (state.currentSession?.id === action.payload.sessionId) {
        const student = state.currentSession.students.find(
          (s) => s.id === action.payload.studentId,
        );
        if (student) {
          student.status = action.payload.status;
        }
      }
    },
  },
  extraReducers: (builder) => {
    // Fetch sessions
    builder
      .addCase(fetchAttendanceSessions.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchAttendanceSessions.fulfilled, (state, action) => {
        state.isLoading = false;
        state.sessions = action.payload;
        state.error = null;
      })
      .addCase(fetchAttendanceSessions.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      });

    // Create session
    builder
      .addCase(createAttendanceSession.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(createAttendanceSession.fulfilled, (state, action) => {
        state.isLoading = false;
        state.sessions.unshift(action.payload);
        state.currentSession = action.payload;
        state.error = null;
      })
      .addCase(createAttendanceSession.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      });

    // Update status
    builder
      .addCase(updateAttendanceStatus.pending, (state) => {
        state.error = null;
      })
      .addCase(updateAttendanceStatus.fulfilled, (state, action) => {
        const { sessionId, studentId, status } = action.payload;

        const session = state.sessions.find((s) => s.id === sessionId);
        if (session) {
          const student = session.students.find((s) => s.id === studentId);
          if (student) {
            student.status = status;
          }
        }

        if (state.currentSession?.id === sessionId) {
          const student = state.currentSession.students.find(
            (s) => s.id === studentId,
          );
          if (student) {
            student.status = status;
          }
        }

        state.error = null;
      })
      .addCase(updateAttendanceStatus.rejected, (state, action) => {
        state.error = action.payload as string;
      });

    // Complete session
    builder
      .addCase(completeAttendanceSession.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(completeAttendanceSession.fulfilled, (state, action) => {
        state.isLoading = false;

        const session = state.sessions.find((s) => s.id === action.payload);
        if (session) {
          session.isCompleted = true;
        }

        if (state.currentSession?.id === action.payload) {
          state.currentSession.isCompleted = true;
        }

        state.error = null;
      })
      .addCase(completeAttendanceSession.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      });

    // Update attendance status action
    builder
      .addCase(updateAttendanceStatusAction.pending, (state) => {
        state.error = null;
      })
      .addCase(updateAttendanceStatusAction.fulfilled, (state, action) => {
        state.error = null;
      })
      .addCase(updateAttendanceStatusAction.rejected, (state, action) => {
        state.error = action.payload as string;
      });

    // Update attendance evaluation action
    builder
      .addCase(updateAttendanceEvaluationAction.pending, (state) => {
        state.error = null;
      })
      .addCase(updateAttendanceEvaluationAction.fulfilled, (state, action) => {
        state.error = null;
      })
      .addCase(updateAttendanceEvaluationAction.rejected, (state, action) => {
        state.error = action.payload as string;
      });
  },
});

// Export actions
export const {
  setCurrentSession,
  clearError,
  setFilters,
  clearFilters,
  updateStudentStatusLocally,
} = attendanceSlice.actions;

// Export selectors (sẽ được typed trong store/index.ts)
export const selectAttendance = (state: any) => state.attendance;
export const selectSessions = (state: any) => state.attendance.sessions;
export const selectCurrentSession = (state: any) =>
  state.attendance.currentSession;
export const selectAttendanceLoading = (state: any) =>
  state.attendance.isLoading;
export const selectAttendanceError = (state: any) => state.attendance.error;
export const selectFilters = (state: any) => state.attendance.filters;

// Complex selectors
export const selectFilteredSessions = (state: any) => {
  const { sessions, filters } = state.attendance;

  return sessions.filter((session: AttendanceSession) => {
    // Filter by class
    if (filters.classId && session.classId !== filters.classId) {
      return false;
    }

    // Filter by date range
    if (filters.dateRange.start && session.date < filters.dateRange.start) {
      return false;
    }
    if (filters.dateRange.end && session.date > filters.dateRange.end) {
      return false;
    }

    return true;
  });
};

export const selectAttendanceStats = (state: any) => {
  const sessions = state.attendance.sessions;

  return {
    total: sessions.length,
    completed: sessions.filter((s: AttendanceSession) => s.isCompleted).length,
    pending: sessions.filter((s: AttendanceSession) => !s.isCompleted).length,
  };
};

// Export reducer
export default attendanceSlice.reducer;
