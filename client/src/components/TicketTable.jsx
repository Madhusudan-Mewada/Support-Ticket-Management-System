import { STATUSES } from "../constants";
import { formatDate } from "../utils";
import Options from "./Options";

const COLUMNS = ["Ticket ID", "Customer", "Subject", "Priority", "Status", "Created", "Actions"];

export default function TicketTable({ tickets, onStatusChange, onView, onDelete }) {
  return (
    <div className="table-responsive">
      <table className="table table-bordered table-striped align-middle">
        <thead>
          <tr>
            {COLUMNS.map((column) => <th key={column}>{column}</th>)}
          </tr>
        </thead>
        <tbody>
          {tickets.map((ticket) => (
            <tr key={ticket._id}>
              <td>{ticket._id.slice(-6)}</td>
              <td>{ticket.customerName}</td>
              <td>{ticket.subject}</td>
              <td>{ticket.priority}</td>
              <td>
                <select
                  className="form-select"
                  value={ticket.status}
                  onChange={(e) => onStatusChange(ticket._id, e.target.value)}
                >
                  <Options values={STATUSES} />
                </select>
              </td>
              <td>{formatDate(ticket.createdAt)}</td>
              <td>
                <button className="btn btn-info btn-sm me-2" onClick={() => onView(ticket._id)}>View</button>
                <button className="btn btn-danger btn-sm" onClick={() => onDelete(ticket._id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
