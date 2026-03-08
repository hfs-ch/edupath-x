import { apiClient } from "./client";
import type { EduPathRequest, EduPathResponse } from "./types";

export async function analyzeStudent(
  payload: EduPathRequest
): Promise<EduPathResponse> {
  const { data } = await apiClient.post<EduPathResponse>(
    "/api/edupath/analyze",
    payload
  );
  return data;
}

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

export async function sendChatMessage(
  message: string,
  history: ChatMessage[] = []
): Promise<{ response: string; error?: string }> {
  const { data } = await apiClient.post<{ response: string; error?: string }>(
    "/api/chat",
    { message, history }
  );
  return data;
}

