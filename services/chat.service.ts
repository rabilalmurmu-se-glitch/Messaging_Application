import API from "@/config/api";
import { Response } from "./types/common";

const CHAT = {
  CREATE: "/chat",
  GET: "/chat",
};

export const createNewChat = async (
  participantId: string
): Promise<Response> => {
  try {
    const response = await API.post(CHAT.CREATE, {
      participants: [participantId],
    });
    return {
      status: 200,
      message: "Chat created successfully!",
      data: response.data,
    };
  } catch (error: any) {
    return {
      status: error?.response?.status || error?.status || 500,
      message:
        error?.response?.message || error?.message || "Fail to create new chat",
      data: null,
      error,
    };
  }
};

export const getChats = async (): Promise<Response> => {
  try {
    const response = await API.get(CHAT.GET);
    return {
      status: 200,
      message: "Chats fetched successfully!",
      data: response.data,
    };
  } catch (error: any) {
    return {
      status: error?.response?.status || error?.status || 500,
      message:
        error?.response?.message || error?.message || "Failed to fetch chats",
      data: null,
      error,
    };
  }
};
