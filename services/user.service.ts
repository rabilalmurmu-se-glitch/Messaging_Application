import API from "@/config/api";
import { Response } from "./types/common";

const PROFILE = {
  GET: "/profile",
  UPDATE: "/profile",
  GET_PARTISIPANTS: "/user/participants-by-email/",
};

export const getUserProfile = async (): Promise<Response> => {
  try {
    const response = await API.get(PROFILE.GET);
    return {
      status: 200,
      message: "Fetched User's profile successfully!",
      data: response.data,
    };
  } catch (error: any) {
    return {
      status: error?.response?.status || error?.status || 500,
      message:
        error?.response?.message ||
        error?.message ||
        "Fail to fetch user's profile",
      data: null,
      error,
    };
  }
};
export interface ProfilPayload {
  name?: string;
  bio?: string;
  dob: Date;
  facebook?: string;
  twitter?: string;
  linkedin?: string;
  instagram?: string;
}

export const updateProfile = async (
  payload: ProfilPayload,
  profile?: any
): Promise<Response> => {
  try {
    let requestPayload = {};
    if (profile?.name) {
      console.log("PILE", profile);
      requestPayload = createFormData(profile, payload);
    } else {
      requestPayload = payload;
    }
    const response = await API.patch(PROFILE.UPDATE, requestPayload, {
      headers: {
        "Content-Type": profile?.name
          ? "multipart/form-data"
          : "application/json",
      },
    });
    return {
      status: 200,
      message: "Fetched User's profile successfully!",
      data: response.data,
    };
  } catch (error: any) {
    console.log("ERROR==>", JSON.stringify(error));
    return {
      status: error?.response?.status || error?.status || 500,
      message:
        error?.response?.message || error?.message || "Fail to update profile",
      data: null,
      error,
    };
  }
};

export const getPartisipantsByEmail = async (
  email: string
): Promise<Response> => {
  try {
    const response = await API.get(PROFILE.GET_PARTISIPANTS + email);
    return {
      status: 200,
      message: "Fetched participants successfully!",
      data: response.data,
    };
  } catch (error: any) {
    return {
      status: error?.response?.status || error?.status || 500,
      message:
        error?.response?.message ||
        error?.message ||
        "Fail to fetch participants",
      data: null,
      error,
    };
  }
};

const createFormData = (file: any, body: ProfilPayload) => {
  const data = new FormData();
  data.append("avatar", file as any);
  Object.keys(body).forEach((key) => {
    //@ts-ignore
    data.append(key, body[key] || "");
  });
  return data;
};


