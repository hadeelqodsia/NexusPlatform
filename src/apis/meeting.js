import API from "./api";

// create meeting
export const createMeeting = async (data) => {
  const res = await API.post("/meetings", data);
  return res.data;
};

// get meetings
export const getMeetings = async () => {
  const res = await API.get("/meetings");
  return res.data;
};

// update meeting
export const updateMeeting = async (id, status) => {
  const res = await API.put(`/meetings/${id}`, { status });
  return res.data;
};