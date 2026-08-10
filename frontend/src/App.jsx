import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Destinations from "./pages/Destinations";
import DestinationDetails from "./pages/DestinationDetails";
import Hotels from "./pages/Hotels";
import HotelDetails from "./pages/HotelDetails";
import Packages from "./pages/Packages";
import PackageDetails from "./pages/PackageDetails";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route path="/destinations" element={<Destinations />} />
        <Route
          path="/destinations/:id"
          element={<DestinationDetails />}
        />

        <Route path="/hotels" element={<Hotels />} />
        <Route path="/hotels/:id" element={<HotelDetails />} />

        <Route path="/packages" element={<Packages />} />
        <Route
          path="/packages/:id"
          element={<PackageDetails />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;