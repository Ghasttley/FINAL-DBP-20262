import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";

interface TicketList {
    id: number;
	name: string;
	edificio: string;
	piso: number;
	estado: string;
    descripcion: string;
}

export default function TicketList() {
	const [dashboard, setDashboard] = useState<TicketList[]>([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState("");
	const navigate = useNavigate();

	useEffect(() => {
		async function fetchDashboard() {
			try {
				const me = (await api.get("/users/current")).data;
				const key = `dashboard:${me.email}`;
				const savedIds: number[] = JSON.parse(localStorage.getItem(key) ?? "[]");
				
				if (savedIds.length === 0) {
					setLoading(false); return;
				}

				const results = await Promise.allSettled(
					savedIds.map((id) => api.get(`/locations/${id}`))
				);

				const validDashboards = results
					.filter((r) => r.status === "fulfilled")
					.map((r: any) => r.value.data);
				
				setDashboard(validDashboards);
			} catch (err) {
				setError("Error al cargar. Intenta de nuevo.");
				console.error("Error al cargar", err);
			} finally {
				setLoading(false);
			}
		}

		fetchDashboard();
	}, []);

	if (loading) return <p className="text-center mt-10">Cargando...</p>;
	if (error) return <p className="text-red-700 text-center mt-10">{error}</p>;

	return (
		<div className="w-full max-w-4xl mx-auto p-4 flex flex-col items-center">
			<h1 className="text-2xl font-bold mb-4">Mis Tickets</h1>
			
			{dashboard.length === 0 ? (
				<p>No tiene tickets.</p>
			) : (
				<div className="w-full overflow-x-auto">
					<table className="w-full text-left border-collapse bg-white rounded-lg overflow-hidden shadow-md">
						<thead className="bg-slate-200">
							<tr>
								<th className="p-3">ID</th>
								<th className="p-3">Nombre</th>
								<th className="p-3">Edificio</th>
								<th className="p-3">Estado</th>
								<th className="p-3">Descripción</th>
							</tr>
						</thead>
						<tbody>
							{dashboard.map((d) => (
								<tr key={d.id} className="border-b">
									<td className="p-3">{d.id}</td>
									<td className="p-3">{d.name}</td>
									<td className="p-3">{d.edificio}</td>
                                    <td className="p-3">{d.piso}</td>
                                    <td className="p-3">{d.estado}</td>
                                    <td className="p-3">{d.descripcion}</td>
									<td className="p-3">
										<button 
											onClick={() => navigate(`/locations/${d.id}`)}
											className="text-blue-600 underline"
										>
											Ver detalle
										</button>
									</td>
								</tr>
							))}
						</tbody>
					</table>
				</div>
			)}
		</div>
	);
}