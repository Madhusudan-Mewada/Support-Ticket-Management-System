import { useEffect, useState } from "react";
import axios from "axios";

const API = import.meta.env.VITE_API_URL;

export default function Deshk() {
  const [tickets, setTickets] = useState([]);
  const [filter, setFilter] = useState("All");
  const [showForm, setShowForm] = useState(false);
  const [selected, setSelected] = useState(null);

  const [customerName, setCustomerName] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("Low");
  const [saving, setSaving] = useState(false);

  // saare tickets lana
  const getTickets = async () => {
    try {
      const res = await axios.get(`${API}/tickets`);
      setTickets(res.data.data.result);
    } catch (err) {
      console.log(err);
      alert("Tickets load nahi huye");
    }
  };

  useEffect(() => {
    getTickets();
  }, []);

  // form kholna
  const openForm = () => {
    setCustomerName("");
    setCustomerEmail("");
    setSubject("");
    setDescription("");
    setPriority("Low");
    setShowForm(true);
  };

  // naya ticket banana
  const createTicket = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await axios.post(`${API}/tickets`, {
        customerName,
        customerEmail,
        subject,
        description,
        priority,
      });
      alert("Ticket created");
      setShowForm(false);
      getTickets();
    } catch (err) {
      console.log(err);
      alert("Ticket create nahi hua");
    }
    setSaving(false);
  };

  // status badalna
  const updateStatus = async (id, status) => {
    try {
      await axios.put(`${API}/tickets/${id}`, { status });
      getTickets();
    } catch (err) {
      console.log(err);
      alert("Status update nahi hua");
    }
  };

  // ticket delete karna
  const deleteTicket = async (id) => {
    if (!window.confirm("Delete this ticket?")) return;

    try {
      await axios.delete(`${API}/tickets/${id}`);
      getTickets();
    } catch (err) {
      console.log(err);
      alert("Ticket delete nahi hua");
    }
  };

  // ek ticket dekhna
  const viewTicket = async (id) => {
    try {
      const res = await axios.get(`${API}/tickets/${id}`);
      setSelected(res.data.data.result);
    } catch (err) {
      console.log(err);
      alert("Ticket load nahi hua");
    }
  };

  const openCount = tickets.filter((t) => t.status === "Open").length;
  const progressCount = tickets.filter((t) => t.status === "In Progress").length;
  const resolvedCount = tickets.filter((t) => t.status === "Resolved").length;

  const filteredTickets = tickets.filter((t) => filter === "All" || t.status === filter);

  return (
    <div className="container py-4">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2>Support Desk</h2>
        <button className="btn btn-primary" onClick={openForm}>Create Ticket</button>
      </div>

      {/* count cards */}
      <div className="row g-3 mb-3">
        <div className="col-6 col-md-3">
          <div className="card card-body">
            <h3>{tickets.length}</h3>
            Total tickets
          </div>
        </div>
        <div className="col-6 col-md-3">
          <div className="card card-body">
            <h3>{openCount}</h3>
            Open tickets
          </div>
        </div>
        <div className="col-6 col-md-3">
          <div className="card card-body">
            <h3>{progressCount}</h3>
            In Progress tickets
          </div>
        </div>
        <div className="col-6 col-md-3">
          <div className="card card-body">
            <h3>{resolvedCount}</h3>
            Resolved tickets
          </div>
        </div>
      </div>

      {/* filter */}
      <select className="form-select w-auto mb-3" value={filter} onChange={(e) => setFilter(e.target.value)}>
        <option>All</option>
        <option>Open</option>
        <option>In Progress</option>
        <option>Resolved</option>
      </select>

      {/* table */}
      <div className="table-responsive">
        <table className="table table-bordered table-striped align-middle">
          <thead>
            <tr>
              <th>Ticket ID</th>
              <th>Customer</th>
              <th>Subject</th>
              <th>Priority</th>
              <th>Status</th>
              <th>Created</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredTickets.map((ticket) => (
              <tr key={ticket._id}>
                <td>{ticket._id.slice(-6)}</td>
                <td>{ticket.customerName}</td>
                <td>{ticket.subject}</td>
                <td>{ticket.priority}</td>
                <td>
                  <select
                    className="form-select"
                    value={ticket.status}
                    onChange={(e) => updateStatus(ticket._id, e.target.value)}
                  >
                    <option>Open</option>
                    <option>In Progress</option>
                    <option>Resolved</option>
                  </select>
                </td>
                <td>{new Date(ticket.createdAt).toLocaleDateString("en-IN")}</td>
                <td>
                  <button className="btn btn-info btn-sm me-2" onClick={() => viewTicket(ticket._id)}>View</button>
                  <button className="btn btn-danger btn-sm" onClick={() => deleteTicket(ticket._id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {filteredTickets.length === 0 && <p className="text-center">No tickets found</p>}

      {/* create ticket popup */}
      {showForm && (
        <div className="modal d-block bg-dark bg-opacity-50">
          <div className="modal-dialog modal-dialog-scrollable">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">New Ticket</h5>
                <button className="btn-close" onClick={() => setShowForm(false)}></button>
              </div>
              <div className="modal-body">
                <form onSubmit={createTicket}>
                  <label className="form-label">Customer name</label>
                  <input className="form-control mb-3" value={customerName} onChange={(e) => setCustomerName(e.target.value)} required />

                  <label className="form-label">Customer email</label>
                  <input type="email" className="form-control mb-3" value={customerEmail} onChange={(e) => setCustomerEmail(e.target.value)} required />

                  <label className="form-label">Subject</label>
                  <input className="form-control mb-3" value={subject} onChange={(e) => setSubject(e.target.value)} required />

                  <label className="form-label">Description</label>
                  <textarea className="form-control mb-3" value={description} onChange={(e) => setDescription(e.target.value)} required />

                  <label className="form-label">Priority</label>
                  <select className="form-select mb-3" value={priority} onChange={(e) => setPriority(e.target.value)}>
                    <option>Low</option>
                    <option>Medium</option>
                    <option>High</option>
                  </select>

                  <button className="btn btn-primary" disabled={saving}>Save</button>
                </form>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* view ticket popup */}
      {selected && (
        <div className="modal d-block bg-dark bg-opacity-50">
          <div className="modal-dialog modal-dialog-scrollable">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Ticket Details</h5>
                <button className="btn-close" onClick={() => setSelected(null)}></button>
              </div>
              <div className="modal-body">
                <p><b>Customer:</b> {selected.customerName}</p>
                <p><b>Email:</b> {selected.customerEmail}</p>
                <p><b>Subject:</b> {selected.subject}</p>
                <p><b>Description:</b> {selected.description}</p>
                <p><b>Priority:</b> {selected.priority}</p>
                <p><b>Status:</b> {selected.status}</p>
                <p><b>Created:</b> {new Date(selected.createdAt).toLocaleDateString("en-IN")}</p>
                <p><b>Updated:</b> {new Date(selected.updatedAt).toLocaleDateString("en-IN")}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}