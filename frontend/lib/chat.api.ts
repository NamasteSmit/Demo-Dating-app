import api from "@/lib/api";

export const fetchChatList = async () => {
  const res = await api.get("/chat/chats");
  return res.data;
};

export const fetchUserProfile = async (userId: string) => {
  const res = await api.get(`/users/${userId}`);
  return res.data;
};
