import axios from "axios";

const client = axios.create({ baseURL: import.meta.env.VITE_API_URL });

const getResult = (response) => response.data.data.result;

export const fetchTickets = () => client.get("/tickets").then(getResult);
export const fetchTicket = (id) => client.get(`/tickets/${id}`).then(getResult);
export const createTicket = (ticket) => client.post("/tickets", ticket);
export const updateTicketStatus = (id, status) => client.put(`/tickets/${id}`, { status });
export const deleteTicket = (id) => client.delete(`/tickets/${id}`);
