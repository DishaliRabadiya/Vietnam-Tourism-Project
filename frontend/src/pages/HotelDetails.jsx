import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import api from "../services/api";

function HotelDetails() {
  const { id } = useParams();

  const [hotel, setHotel] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchHotel = async () => {
      try {
        const response = await api.get(`/hotels/${id}`);

        console.log("Hotel Details:", response.data);

        const data =
          response.data.hotel ||
          response.data.data ||
          response.data;

        setHotel(data);
      } catch (error) {
        console.error("Fetch Hotel Error:", error);

        setError(
          error.response?.data?.message ||
            "Failed to load hotel"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchHotel();
  }, [id]);

  if (loading) {
    return <h2>Loading hotel...</h2>;
  }

  if (error) {
    return <h2>{error}</h2>;
  }

  if (!hotel) {
    return <h2>Hotel not found.</h2>;
  }

  return (
    <div>
      <Link to="/hotels">
        ← Back to Hotels
      </Link>

      <h1>{hotel.name}</h1>

      {hotel.image && (
        <img
          src={hotel.image}
          alt={hotel.name}
          width="500"
        />
      )}

      <h3>Hotel Information</h3>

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

      {hotel.description && (
        <>
          <h3>Description</h3>
          <p>{hotel.description}</p>
        </>
      )}

      {hotel.address && (
        <>
          <h3>Address</h3>
          <p>{hotel.address}</p>
        </>
      )}

      {hotel.amenities && hotel.amenities.length > 0 && (
        <>
          <h3>Amenities</h3>

          <ul>
            {hotel.amenities.map((amenity, index) => (
              <li key={index}>{amenity}</li>
            ))}
          </ul>
        </>
      )}

      {/* Destination Relationship */}
      {hotel.destination && (
        <>
          <h3>Destination</h3>

          <p>
            {typeof hotel.destination === "object"
              ? hotel.destination.name
              : hotel.destination}
          </p>

          {typeof hotel.destination === "object" &&
            hotel.destination._id && (
              <Link
                to={`/destinations/${hotel.destination._id}`}
              >
                View Destination
              </Link>
            )}
        </>
      )}
    </div>
  );
}

export default HotelDetails;