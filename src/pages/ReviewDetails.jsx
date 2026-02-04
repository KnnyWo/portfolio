import { useParams } from "react-router-dom";

export default function ReviewDetails() {
  const { id } = useParams();
  const reviews = JSON.parse(localStorage.getItem("reviews")) || [];
  const review = reviews.find(r => r.id == id);

  if (!review) return <p>Review not found</p>;

  return (
    <div className="p-8">
      <h2 className="text-xl font-bold">{review.name}</h2>
      <p className="mt-2">{review.comment}</p>
    </div>
  );
}
