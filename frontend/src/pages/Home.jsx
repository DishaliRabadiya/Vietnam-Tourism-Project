import { useEffect } from "react";
import api from "../services/api";

function Home() {
  useEffect(() => {
    const testConnection = async () => {
      try {
        const response = await api.get("/destinations");

        console.log("Backend connected successfully!");
        console.log(response.data);
      } catch (error) {
        console.error(
          "Backend connection failed:",
          error.response?.data || error.message
        );
      }
    };

    testConnection();
  }, []);

  return (
    <div>
      <h1>Vietnam Tourism</h1>
      <p>Frontend is connected to backend.</p>
    </div>
  );
}

export default Home;