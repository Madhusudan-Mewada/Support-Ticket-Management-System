import { STATUSES } from "../constants";

export default function StatsCards({ tickets }) {
  const cards = [
    { label: "Total tickets", count: tickets.length },
    ...STATUSES.map((status) => ({
      label: `${status} tickets`,
      count: tickets.filter((ticket) => ticket.status === status).length,
    })),
  ];

  return (
    <div className="row g-3 mb-3">
      {cards.map(({ label, count }) => (
        <div key={label} className="col-6 col-md-3">
          <div className="card card-body">
            <h3>{count}</h3>
            {label}
          </div>
        </div>
      ))}
    </div>
  );
}
