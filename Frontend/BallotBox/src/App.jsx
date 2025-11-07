// App.js
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import BallotBoxLanding from './components/BallotBoxLanding/BallotBoxLanding';
import BallotBoxLogin from './components/BallotBoxLogin/BallotBoxLogin';
import Layout from './components/Layout/Layout';
import DashboardLayout from './components/DashboardLayout/DashboardLayout';
import UserDashboard from './components/UserDashboard/UserDashboard';
import StudentRegistration from './components/StudentRegistration/StudentRegistration';

function App() {
  return (
    <>
      <Router>
        <Routes>
          {/* Public routes with main Layout */}
          <Route path="/" element={<Layout />}>
            <Route index element={<BallotBoxLanding />} />
            <Route path="/login" element={<BallotBoxLogin />} />
            <Route path="/signup" element={<StudentRegistration />} />
          </Route>
          
          {/* Dashboard routes with DashboardLayout */}
          <Route path="/dashboard" element={<DashboardLayout />}>
            <Route index element={<UserDashboard />} />
            {/* Add other dashboard routes here */}
            {/* <Route path="profile" element={<Profile />} /> */}
            {/* <Route path="elections" element={<Elections />} /> */}
            {/* <Route path="results" element={<Results />} /> */}
          </Route>
        </Routes>
      </Router>
    </>
  );
}

export default App;