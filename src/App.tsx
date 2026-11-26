import './App.css';
import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom";

import Navbar from "./components/Navbar";
import Register from "./components/Register";
import Login from "./components/Login";
import Dashboard from "./components/Dashboard";
import LocationList from "./components/LocationList";
import TicketManagement from "./components/TicketManagement";
import TicketDetail from "./components/TicketDetail";

function ProtectedRoute({ children }: { children: React.ReactNode }) {
	const token = localStorage.getItem("token");
	if (!token) return <Navigate to="/login" replace />;
	return <>{children}</>;
}

export default function App() {
	return (
		<BrowserRouter>
			<Navbar />
			<Routes>
				<Route 
					path="/" 
					element={
						localStorage.getItem("token") 
							? <Navigate to="/locations" replace />
							: <Navigate to="/login" replace />
					} 
				/>
				
				<Route path="/login" element={<Login />} />
				<Route path="/register" element={<Register />} />
				
				<Route path="/locations" element={<ProtectedRoute><FlightList /></ProtectedRoute>} />
				<Route path="/flights/book" element={<ProtectedRoute><FlightBooking /></ProtectedRoute>} />
				<Route path="/dashboard" element={<ProtectedRoute><ReserveList /></ProtectedRoute>} />
				<Route path="/locations/:id" element={<ProtectedRoute><BookingDetail /></ProtectedRoute>} />
        <Route path="/locations/:id/tickets" element={<ProtectedRoute> ... </ProtectedRoute>}

				<Route path="*" element={<h1 className="text-2xl p-4 text-center">404 - Not Found</h1>} />
			</Routes>
		</BrowserRouter>
	);
}