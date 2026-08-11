import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import api from "../services/api";

function PackageDetails() {
  const { id } = useParams();

  const [tourPackage, setTourPackage] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchPackage = async () => {
      try {
        const response = await api.get(`/packages/${id}`);

        console.log("Package Details:", response.data);

        const data =
          response.data.package ||
          response.data.data ||
          response.data;

        setTourPackage(data);
      } catch (error) {
        console.error("Fetch Package Error:", error);

        setError(
          error.response?.data?.message ||
            "Failed to load tour package"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchPackage();
  }, [id]);

  if (loading) {
    return <h2>Loading package...</h2>;
  }

  if (error) {
    return <h2>{error}</h2>;
  }

  if (!tourPackage) {
    return <h2>Package not found.</h2>;
  }

  return (
    <div>
      <Link to="/packages">
        ← Back to Packages
      </Link>

      <h1>{tourPackage.title}</h1>

      {tourPackage.image && (
        <img
          src={tourPackage.image}
          alt={tourPackage.title}
          width="500"
        />
      )}

      <h3>Description</h3>

      <p>{tourPackage.description}</p>

      <h3>Package Information</h3>

      <p>
        <strong>Duration:</strong>{" "}
        {tourPackage.durationDays} Days /{" "}
        {tourPackage.durationNights} Nights
      </p>

      <p>
        <strong>Price:</strong> ₹{tourPackage.price}
      </p>

      <p>
        <strong>Maximum Travelers:</strong>{" "}
        {tourPackage.maxTravelers}
      </p>

      <p>
        <strong>Available Seats:</strong>{" "}
        {tourPackage.availableSeats}
      </p>

      {/* Destination */}
      {tourPackage.destination && (
        <>
          <h3>Destination</h3>

          {typeof tourPackage.destination === "object" ? (
            <>
              <p>
                {tourPackage.destination.name}
              </p>

              {tourPackage.destination._id && (
                <Link
                  to={`/destinations/${tourPackage.destination._id}`}
                >
                  View Destination
                </Link>
              )}
            </>
          ) : (
            <p>{tourPackage.destination}</p>
          )}
        </>
      )}

      {/* Hotels */}
      {tourPackage.hotels &&
        tourPackage.hotels.length > 0 && (
          <>
            <h3>Hotels</h3>

            {tourPackage.hotels.map((hotel) => (
              <div key={hotel._id || hotel}>
                {typeof hotel === "object" ? (
                  <>
                    <h4>{hotel.name}</h4>

                    {hotel.image && (
                      <img
                        src={hotel.image}
                        alt={hotel.name}
                        width="250"
                      />
                    )}

                    {hotel.pricePerNight !== undefined && (
                      <p>
                        Price per night: ₹
                        {hotel.pricePerNight}
                      </p>
                    )}

                    {hotel.rating !== undefined && (
                      <p>
                        Rating: {hotel.rating}
                      </p>
                    )}

                    {hotel._id && (
                      <Link
                        to={`/hotels/${hotel._id}`}
                      >
                        View Hotel
                      </Link>
                    )}
                  </>
                ) : (
                  <p>Hotel ID: {hotel}</p>
                )}

                <hr />
              </div>
            ))}
          </>
        )}

      {/* Included */}
      {tourPackage.included &&
        tourPackage.included.length > 0 && (
          <>
            <h3>Included</h3>

            <ul>
              {tourPackage.included.map(
                (item, index) => (
                  <li key={index}>{item}</li>
                )
              )}
            </ul>
          </>
        )}

      {/* Excluded */}
      {tourPackage.excluded &&
        tourPackage.excluded.length > 0 && (
          <>
            <h3>Excluded</h3>

            <ul>
              {tourPackage.excluded.map(
                (item, index) => (
                  <li key={index}>{item}</li>
                )
              )}
            </ul>
          </>
        )}
    </div>
  );
}

export default PackageDetails;