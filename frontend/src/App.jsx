
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./Context/AuthContext";

import Landing from "./pages/Landing/Landing";
import Auth from "./pages/Auth/Auth";
import ProtectedRoute from "./Components/ProtectedRoute";
import Layout from "./Components/Layout/Layout";

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Landing />} />
          <Route path="/auth" element={<Auth />} />

          {/* Protected Routes */}
          <Route
            element={
              <ProtectedRoute>
                <Layout />
              </ProtectedRoute>
            }
          >
            <Route
              path="/dashboard"
              element={<div>Dashboard Page</div>}
            />

            <Route
              path="/questions/ask"
              element={<div>Ask Question Page</div>}
            />

            <Route
              path="/my-questions"
              element={<div>My Questions Page</div>}
            />

            <Route
              path="/questions/:questionHash"
              element={<div>Question Details Page</div>}
            />
          </Route>
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
