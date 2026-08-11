import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";

function Packages() {
  const [packages, setPackages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchPackages = async () => {
      try {
        const response = await api.get("/packages");

        console.log("Packages:", response.data);

        const data =
          response.data.packages ||
          response.data.data ||
          response.data;

        setPackages(Array.isArray(data) ? data : []);
      } catch (error) {
        console.error("Fetch Packages Error:", error);

        setError(
          error.response?.data?.message ||
            "Failed to load tour packages"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchPackages();
  }, []);

  if (loading) {
    return <h2>Loading tour packages...</h2>;
  }

  if (error) {
    return <h2>{error}</h2>;
  }

  return (
    <div>
      <h1>Vietnam Tour Packages</h1>

      {packages.length === 0 ? (
        <p>No tour packages found.</p>
      ) : (
        <div>
          {packages.map((tourPackage) => (
            <div key={tourPackage._id}>
              <h2>{tourPackage.title}</h2>

              {tourPackage.image && (
                <img
                  src={tourPackage.image}
                  alt={tourPackage.title}
                  width="300"
                />
              )}

              <p>
                {tourPackage.description}
              </p>

              <p>
                <strong>Duration:</strong>{" "}
                {tourPackage.durationDays} Days /{" "}
                {tourPackage.durationNights} Nights
              </p>

              <p>
                <strong>Price:</strong>{" "}
                ₹{tourPackage.price}
              </p>

              <p>
                <strong>Maximum Travelers:</strong>{" "}
                {tourPackage.maxTravelers}
              </p>

              <p>
                <strong>Available Seats:</strong>{" "}
                {tourPackage.availableSeats}
              </p>

              {tourPackage.destination && (
                <p>
                  <strong>Destination:</strong>{" "}
                  {typeof tourPackage.destination === "object"
                    ? tourPackage.destination.name
                    : tourPackage.destination}
                </p>
              )}

              <Link to={`/packages/${tourPackage._id}`}>
                View Package Details
              </Link>

              <hr />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Packages;