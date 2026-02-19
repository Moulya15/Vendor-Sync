import React, { createContext, useContext, useReducer, useEffect } from 'react';
import * as authAPI from '../api/authApi';

const initialState = {
  user: null,
  token: null,
  isAuthenticated: false,
  isLoading: true,
  error: null
};

const AUTH_ACTIONS = {
  AUTH_START: 'AUTH_START',
  AUTH_SUCCESS: 'AUTH_SUCCESS',
  AUTH_FAIL: 'AUTH_FAIL',
  LOGOUT: 'LOGOUT',
  CLEAR_ERROR: 'CLEAR_ERROR',
  SET_LOADING: 'SET_LOADING'
};

const authReducer = (state, action) => {
  switch (action.type) {
    case AUTH_ACTIONS.AUTH_START:
      return { ...state, isLoading: true, error: null };
    case AUTH_ACTIONS.AUTH_SUCCESS:
      return {
        ...state,
        user: action.payload.user,
        token: action.payload.token,
        isAuthenticated: true,
        isLoading: false,
        error: null
      };
    case AUTH_ACTIONS.AUTH_FAIL:
      return {
        ...state,
        user: null,
        token: null,
        isAuthenticated: false,
        isLoading: false,
        error: action.payload
      };
    case AUTH_ACTIONS.LOGOUT:
      return { ...initialState, isLoading: false };
    case AUTH_ACTIONS.CLEAR_ERROR:
      return { ...state, error: null };
    case AUTH_ACTIONS.SET_LOADING:
      return { ...state, isLoading: action.payload };
    default:
      return state;
  }
};

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [state, dispatch] = useReducer(authReducer, initialState);

  useEffect(() => {
    const token = localStorage.getItem('vendorsync_token');
    const userJSON = localStorage.getItem('vendorsync_user');
    if (token && userJSON) {
      try {
        const user = JSON.parse(userJSON);
        dispatch({ type: AUTH_ACTIONS.AUTH_SUCCESS, payload: { token, user } });
      } catch {
        localStorage.removeItem('vendorsync_token');
        localStorage.removeItem('vendorsync_user');
        dispatch({ type: AUTH_ACTIONS.SET_LOADING, payload: false });
      }
    } else {
      dispatch({ type: AUTH_ACTIONS.SET_LOADING, payload: false });
    }
  }, []);

  const login = async (email, password) => {
    dispatch({ type: AUTH_ACTIONS.AUTH_START });
    try {
      const response = await authAPI.login(email, password);
      const { success, data, message } = response.data;
      if (success) {
        localStorage.setItem('vendorsync_token', data.token);
        localStorage.setItem('vendorsync_user', JSON.stringify(data.user));
        dispatch({ type: AUTH_ACTIONS.AUTH_SUCCESS, payload: { user: data.user, token: data.token } });
        return { success: true };
      } else {
        dispatch({ type: AUTH_ACTIONS.AUTH_FAIL, payload: message || 'Login failed' });
        return { success: false, error: message };
      }
    } catch (error) {
      const errorMessage = error.response?.data?.message || 'Login failed';
      dispatch({ type: AUTH_ACTIONS.AUTH_FAIL, payload: errorMessage });
      return { success: false, error: errorMessage };
    }
  };

  const register = async (userData, file) => {
    dispatch({ type: AUTH_ACTIONS.AUTH_START });
    try {
      const response = await authAPI.register(userData, file);
      const { success, data, message } = response.data;
      if (success) {
        localStorage.setItem('vendorsync_token', data.token);
        localStorage.setItem('vendorsync_user', JSON.stringify(data.user));
        dispatch({ type: AUTH_ACTIONS.AUTH_SUCCESS, payload: { user: data.user, token: data.token } });
        return { success: true };
      } else {
        const errorMessage = message || 'Registration failed';
        dispatch({ type: AUTH_ACTIONS.AUTH_FAIL, payload: errorMessage });
        return { 
          success: false, 
          error: errorMessage,
          errors: response.data.errors || null
        };
      }
    } catch (error) {
      const errorData = error.response?.data || {};
      const errorMessage = errorData.message || 'Registration failed';
      dispatch({ type: AUTH_ACTIONS.AUTH_FAIL, payload: errorMessage });
      return { 
        success: false, 
        error: errorMessage,
        errors: errorData.errors || null
      };
    }
  };

  const logout = () => {
    localStorage.removeItem('vendorsync_token');
    localStorage.removeItem('vendorsync_user');
    dispatch({ type: AUTH_ACTIONS.LOGOUT });
  };

  const clearError = () => {
    dispatch({ type: AUTH_ACTIONS.CLEAR_ERROR });
  };

  return (
    <AuthContext.Provider value={{
      ...state,
      login,
      register,
      logout,
      clearError
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
};

export default AuthContext;
