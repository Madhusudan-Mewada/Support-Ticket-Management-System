import { useState } from "react";
import { PRIORITIES } from "../constants";
import Options from "./Options";

const EMPTY_TICKET = {
  customerName: "",
  customerEmail: "",
  subject: "",
  description: "",
  priority: PRIORITIES[0],
};

export default function CreateTicketForm({ onSubmit }) {
  const [ticket, setTicket] = useState(EMPTY_TICKET);
  const [isSaving, setIsSaving] = useState(false);

  const handleChange = ({ target: { name, value } }) => {
    setTicket((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSaving(true);
    await onSubmit(ticket);
    setIsSaving(false);
  };

  // Common props for every field
  const fieldProps = (name) => ({ name, value: ticket[name], onChange: handleChange });

  return (
    <form onSubmit={handleSubmit}>
      <label className="form-label">Customer name</label>
      <input className="form-control mb-3" {...fieldProps("customerName")} required />

      <label className="form-label">Customer email</label>
      <input type="email" className="form-control mb-3" {...fieldProps("customerEmail")} required />

      <label className="form-label">Subject</label>
      <input className="form-control mb-3" {...fieldProps("subject")} required />

      <label className="form-label">Description</label>
      <textarea className="form-control mb-3" {...fieldProps("description")} required />

      <label className="form-label">Priority</label>
      <select className="form-select mb-3" {...fieldProps("priority")}>
        <Options values={PRIORITIES} />
      </select>

      <button className="btn btn-primary" disabled={isSaving}>Save</button>
    </form>
  );
}
