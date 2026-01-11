import API from "@/config/api";
import { Response } from "./types/common";

const USER = {
  SIGN_UP: `/user/register`,
  SIGN_IN: `/user/login`,
};

export interface SignUpPayload {
  name: string;
  email: string;
  password: string;
}

export const signUp = async (payload: SignUpPayload): Promise<Response> => {
  try {
    const requestPayload = {
      username: payload.name,
      password: payload.password,
      email: payload.email,
    };
    const response = await API.post(USER.SIGN_UP, requestPayload);

    return {
      message: "",
      status: 201,
      data: response.data,
      error: null,
    };
  } catch (error: any) {
    return {
      status: error?.response?.status || error?.status || 500,
      message:
        error?.response?.message ||
        error?.message ||
        "Fail to sign up try again after few minutes",
      data: null,
      error,
    };
  }
};

export interface SignInPayload {
  email: string;
  password: string;
}

export const signIn = async (payload: SignInPayload): Promise<Response> => {
  try {
    const requestPayload = {
      email: payload.email,
      password: payload.password,
    };
    const response = await API.post(USER.SIGN_IN, requestPayload);
    return {
      error: null,
      message: "Login success!",
      data: response.data,
      status: 200,
    };
  } catch (error: any) {
    return {
      status: error?.response?.status || error?.status || 500,
      message:
        error?.response?.message ||
        error?.message ||
        "Fail to sign in try again after few minutes",
      data: null,
      error,
    };
  }
};
