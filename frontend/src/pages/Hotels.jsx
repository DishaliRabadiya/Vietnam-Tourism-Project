import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";

function Hotels() {
  const [hotels, setHotels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchHotels = async () => {
      try {
        const response = await api.get("/hotels");

        console.log("Hotels:", response.data);

        const data =
          response.data.hotels ||
          response.data.data ||
          response.data;

        setHotels(Array.isArray(data) ? data : []);
      } catch (error) {
        console.error("Fetch Hotels Error:", error);

        setError(
          error.response?.data?.message ||
            "Failed to load hotels"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchHotels();
  }, []);

  if (loading) {
    return <h2>Loading hotels...</h2>;
  }

  if (error) {
    return <h2>{error}</h2>;
  }

  return (
    <div>
      <h1>Vietnam Hotels</h1>

      {hotels.length === 0 ? (
        <p>No hotels found.</p>
      ) : (
        <div>
          {hotels.map((hotel) => (
            <div key={hotel._id}>
              <h2>{hotel.name}</h2>

              {hotel.image && (
                <img
                  src={hotel.image}
                  alt={hotel.name}
                  width="300"
                />
              )}

              <p>
                <strong>City:</strong>{" "}
                {hotel.city || "Not available"}
              </p>

              <p>
                <strong>Price per night:</strong>{" "}
                ₹{hotel.pricePerNight || 0}
              </p>

              <p>
                <strong>Rating:</strong>{" "}
                {hotel.rating || "Not rated"}
              </p>

              <Link to={`/hotels/${hotel._id}`}>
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

export default Hotels;