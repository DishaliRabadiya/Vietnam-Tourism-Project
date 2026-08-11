import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";

function Destinations() {
  const [destinations, setDestinations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchDestinations = async () => {
      try {
        const response = await api.get("/destinations");

        const data =
          response.data.destinations ||
          response.data.data ||
          response.data;

        setDestinations(Array.isArray(data) ? data : []);
      } catch (error) {
        console.error("Fetch Destinations Error:", error);

        setError(
          error.response?.data?.message ||
            "Failed to load destinations"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchDestinations();
  }, []);

  if (loading) {
    return <h2>Loading destinations...</h2>;
  }

  if (error) {
    return <h2>{error}</h2>;
  }

  return (
    <div>
      <h1>Vietnam Destinations</h1>

      {destinations.length === 0 ? (
        <p>No destinations found.</p>
      ) : (
        <div>
          {destinations.map((destination) => (
            <div key={destination._id}>
              <h2>{destination.name}</h2>

              {destination.image && (
                <img
                  src={destination.image}
                  alt={destination.name}
                  width="300"
                />
              )}

              <p>{destination.description}</p>

              <p>
                <strong>City:</strong> {destination.city}
              </p>

              <Link to={`/destinations/${destination._id}`}>
                View Details
              </Link>

              <hr />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Destinations;