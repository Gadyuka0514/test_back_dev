import api from "./axios";
import { Event, UserEventsResponse } from "../types";

export const eventsApi = {
  getAllEvents: async (): Promise<Event[]> => {
    const response = await api.get<Event[]>("/events");
    return response.data;
  },

  getEventById: async (id: number): Promise<Event> => {
    const response = await api.get<Event>(`/events/${id}`);
    return response.data;
  },

  getUserEvents: async (): Promise<UserEventsResponse> => {
    const response = await api.get<UserEventsResponse>("/events/my-events");
    return response.data;
  },
};
