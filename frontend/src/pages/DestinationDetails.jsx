import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import api from "../services/api";

function DestinationDetails() {
  const { id } = useParams();

  const [destination, setDestination] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchDestination = async () => {
      try {
        const response = await api.get(`/destinations/${id}`);

        const data =
          response.data.destination ||
          response.data.data ||
          response.data;

        setDestination(data);
      } catch (error) {
        console.error("Fetch Destination Error:", error);

        setError(
          error.response?.data?.message ||
            "Failed to load destination"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchDestination();
  }, [id]);

  if (loading) {
    return <h2>Loading destination...</h2>;
  }

  if (error) {
    return <h2>{error}</h2>;
  }

  if (!destination) {
    return <h2>Destination not found.</h2>;
  }

  return (
    <div>
      <Link to="/destinations">
        ← Back to Destinations
      </Link>

      <h1>{destination.name}</h1>

      {destination.image && (
        <img
          src={destination.image}
          alt={destination.name}
          width="500"
        />
      )}

      <h3>Location</h3>

      <p>
        <strong>City:</strong> {destination.city}
      </p>

      {destination.country && (
        <p>
          <strong>Country:</strong> {destination.country}
        </p>
      )}

      <h3>Description</h3>

      <p>{destination.description}</p>

      {destination.category && (
        <>
          <h3>Category</h3>
          <p>{destination.category}</p>
        </>
      )}
    </div>
  );
}

export default DestinationDetails;