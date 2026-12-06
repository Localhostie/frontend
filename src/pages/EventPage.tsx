import { useParams } from "react-router";

export default function EventPage() {
  const { id } = useParams();

  return <h1>EventPageId: {id}</h1>;
}
