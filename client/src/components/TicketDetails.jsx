import { formatDate } from "../utils";

export default function TicketDetails({ ticket }) {
  const details = [
    ["Customer", ticket.customerName],
    ["Email", ticket.customerEmail],
    ["Subject", ticket.subject],
    ["Description", ticket.description],
    ["Priority", ticket.priority],
    ["Status", ticket.status],
    ["Created", formatDate(ticket.createdAt)],
    ["Updated", formatDate(ticket.updatedAt)],
  ];

  return details.map(([label, value]) => (
    <p key={label}><b>{label}:</b> {value}</p>
  ));
}
