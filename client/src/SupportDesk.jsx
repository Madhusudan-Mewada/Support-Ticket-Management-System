import { useEffect, useState } from "react";
import * as ticketApi from "./api/ticketApi";
import { ALL_STATUSES, STATUSES } from "./constants";
import CreateTicketForm from "./components/CreateTicketForm";
import Modal from "./components/Modal";
import Options from "./components/Options";
import StatsCards from "./components/StatsCards";
import TicketDetails from "./components/TicketDetails";
import TicketTable from "./components/TicketTable";

// If the API call fails, log the error and show an alert; if it succeeds, return true.
const runRequest = async (request, errorMessage) => {
  try {
    await request();
    return true;
  } catch (err) {
    console.error(err);
    alert(errorMessage);
    return false;
  }
};

export default function SupportDesk() {
  const [tickets, setTickets] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState(ALL_STATUSES);
  const [showForm, setShowForm] = useState(false);
  const [selectedTicket, setSelectedTicket] = useState(null);

  const loadTickets = async () => {
    await runRequest(async () => setTickets(await ticketApi.fetchTickets()), "Tickets load nahi huye");
    setIsLoading(false);
  };

  useEffect(() => {
    loadTickets();
  }, []);

  const createTicket = async (ticket) => {
    const isCreated = await runRequest(() => ticketApi.createTicket(ticket), "Ticket create nahi hua");
    if (!isCreated) return;

    alert("Ticket created");
    setShowForm(false);
    loadTickets();
  };

  const updateStatus = async (id, status) => {
    const isUpdated = await runRequest(() => ticketApi.updateTicketStatus(id, status), "Status update nahi hua");
    if (isUpdated) loadTickets();
  };

  const deleteTicket = async (id) => {
    if (!window.confirm("Delete this ticket?")) return;

    const isDeleted = await runRequest(() => ticketApi.deleteTicket(id), "Ticket delete nahi hua");
    if (isDeleted) loadTickets();
  };

  const viewTicket = (id) =>
    runRequest(async () => setSelectedTicket(await ticketApi.fetchTicket(id)), "Ticket load nahi hua");

  const filteredTickets = tickets.filter(
    (ticket) => statusFilter === ALL_STATUSES || ticket.status === statusFilter
  );

  return (
    <div className="container py-4">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2>Support Desk</h2>
        <button className="btn btn-primary" onClick={() => setShowForm(true)}>Create Ticket</button>
      </div>

      <StatsCards tickets={tickets} />

      <select className="form-select w-auto mb-3" value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
        <Options values={[ALL_STATUSES, ...STATUSES]} />
      </select>

      <TicketTable tickets={filteredTickets} onStatusChange={updateStatus} onView={viewTicket} onDelete={deleteTicket} />

      {isLoading && <p className="text-center">Loading...</p>}
      {!isLoading && filteredTickets.length === 0 && <p className="text-center">No tickets found</p>}

      {showForm && (
        <Modal title="New Ticket" onClose={() => setShowForm(false)}>
          <CreateTicketForm onSubmit={createTicket} />
        </Modal>
      )}

      {selectedTicket && (
        <Modal title="Ticket Details" onClose={() => setSelectedTicket(null)}>
          <TicketDetails ticket={selectedTicket} />
        </Modal>
      )}
    </div>
  );
}
