import AsyncStorage from "@react-native-async-storage/async-storage";
import { io } from "socket.io-client";

let socket: any;

export const connectSocket = async () => {
  const token = await AsyncStorage.getItem("token");

  socket = io("http://192.168.29.246:4000", {
    auth: { token },
    transports: ["websocket"],
  });

  return socket;
};

export const getSocket = () => socket;
