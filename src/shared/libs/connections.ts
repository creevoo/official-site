import axios from "axios";

export const loopsClient = axios.create({
  baseURL: "https://app.loops.so/api",
  headers: {
    Authorization: `Bearer ${process.env.LOOPS_API_KEY}`,
    Accept: "application/json",
    "Content-Type": "application/json",
  },
});
