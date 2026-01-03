import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./components/Login";
import CreateAccount from "./components/CreateAccount";
import CreateApplication from "./components/CreateApplication";
import ApplicationList from "./components/ApplicationList";
import DoctorBookingList from "./components/BookingList";
import DoctorQueuePanel from "./components/DoctorQueuePanel";
import UserOtpLogin from "./components/users/UserOtpLogin";
import SearchApplication from "./components/users/SearchApplication";
import ViewApplicationDetails from "./components/users/ViewApplicationDetails";
import UserBookings from "./components/users/UserBookings";
import ApplyBookingPage from "./components/users/ApplyBookingPage";

function App() {
  return (
    <Router>
      <Routes>
        {/* Default route */}
        <Route path="/" element={<Login />} />

        {/* Login page */}
        <Route path="/login" element={<Login />} />

        {/* Create account page */}
        <Route path="/create-account" element={<CreateAccount />} />
        <Route path="/create-application" element={<CreateApplication />} />
        <Route path="/application-list" element={<ApplicationList />} />
        <Route path="/booking-list" element={<DoctorBookingList />} />
        <Route path="/doctorQueuePanel" element={<DoctorQueuePanel />} />


        {/* user */}

        <Route path="/user-otp-login" element={<UserOtpLogin />} />
        <Route path="/search-application" element={<SearchApplication />} />
        <Route path="/view-booking" element={<ViewApplicationDetails />} />
        <Route path="/apply-booking" element={<ApplyBookingPage />} />
        <Route path="/user-booking" element={<UserBookings />} />

        

      </Routes>
    </Router>
  );
}

export default App;
