import { Link } from "react-router-dom";

export default function ReviewList() {
  const reviews = JSON.parse(localStorage.getItem("reviews")) || [];

  return (
    <div className="p-8">
      {reviews.map(r => (
        <Link
          key={r.id}
          to={`/reviews/${r.id}`}
          className="block border p-2 mb-2"
        >
          {r.name}
        </Link>
      ))}
    </div>
  );
}
