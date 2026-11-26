import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import api, { errorMessage } from "../api";
import { useNavigate } from "react-router-dom";

interface Dashboard {
    id: string;
	name: string;
	edificio: string;
	piso: number;
	estado: string;
    descripcion: string;
}

const inputClass = "border-2 border-gray-500 rounded-full px-4 py-1 bg-white";

export default function Dashboard() {
    const [name, setName] = useState("");
    const [edificio, setEdificio] = useState("");
    const [piso, setPiso] = useState("");
    const [estado, setEstado] = useState("");
    const [descripcion, setDescripcion] = useState("");

	const [dashboard, setDashboard] = useState<Dashboard[]>([]);
    const [error, setError] = useState("");
	const [successMsg, setSuccessMsg] = useState("");
	const [loading, setLoading] = useState(false);
	const [searched, setSearched] = useState(false);
	
    const navigate = useNavigate();
    const token = localStorage.getItem("token");

    const [page, setPage] = useState(1);
	const [totalPages, setTotalPages] = useState(1);
	const limit = 5;

	async function handleSearch(e?: FormEvent, newPage = 1) {
		e?.preventDefault();
		setError("");
		setSuccessMsg("");
		setLoading(true);
		setSearched(true);

		try {
			const { data } = await api.get("/locations", {
				params: {
					name: name || undefined,
					edificio: edificio || undefined,
                    piso: piso || undefined,
                    estado: estado || undefined,
					page: newPage,
					limit,
				},
			});
			setDashboard(data.items);
			setPage(newPage);
			setTotalPages(data.totalPages || 1);
		} catch (err) {
			setError(errorMessage(err));
		} finally {
			setLoading(false);
		}
	}

	async function handleDashboard(descripcion: string) {
		setError("");
		setSuccessMsg("");

		if (!token) {
			setError("Inicia sesión para continuar.");
			return;
		}

		try {
			const { data } = await api.post("/locations/:id/tickets", { id });

			const me = (await api.get("/users/current")).data;
			const key = `locations:${me.email}`;
			const ids = JSON.parse(localStorage.getItem(key) ?? "[]");
			localStorage.setItem(key, JSON.stringify([...ids, data.id]));

			setSuccessMsg(`Ticket registrado.`);
		} catch (err) {
			setError(errorMessage(err)); 
		}
	}

	return (
		<div className="w-full max-w-5xl mx-auto p-4 flex flex-col items-center">
			<h1 className="text-2xl font-bold mb-4">Ticket Dashboard</h1>

			<form onSubmit={(e) => handleSearch(e, 1)} className="w-full flex flex-wrap gap-2 mb-6 justify-center">
				<input
					type="text"
					placeholder="Nombre"
					className={inputClass}
					value={name}
					onChange={(e) => setName(e.target.value)}
				/>
				<input
					type="text"
					placeholder="edificio"
					className={inputClass}
					value={edificio}
					onChange={(e) => setEdificio(e.target.value)}
				/>
				<input
					type="text"
					placeholder="piso"
					className={inputClass}
					value={piso}
					onChange={(e) => setPiso(e.target.value)}
				/>
                <input
					type="text"
					placeholder="estado"
					className={inputClass}
					value={estado}
					onChange={(e) => setEstado(e.target.value)}
				/>
				<button type="submit" disabled={loading} className="bg-gray-500 text-white font-bold px-6 py-1 rounded-full cursor-pointer hover:bg-gray-600">
					{loading ? "..." : "Search"}
				</button>
			</form>

			{error && <p className="text-red-700 font-bold mb-4">{error}</p>}
			{successMsg && <p className="text-green-700 font-bold mb-4">{successMsg}</p>}

			{searched && dashboard.length === 0 && !loading && (
				<p className="text-lg">No hay tickets.</p>
			)}

			{dashboard.length > 0 && (
				<>
					<div className="w-full overflow-x-auto">
						<table className="w-full text-left border-collapse bg-white rounded-lg overflow-hidden shadow-sm">
							<thead className="bg-gray-200 text-gray-700">
								<tr>
									<th className="p-3">Nombre</th>
									<th className="p-3">Edificio</th>
									<th className="p-3">Piso</th>
									<th className="p-3">Estado</th>
								</tr>
							</thead>
							<tbody>
								{dashboard.map((d) => (
									<tr key={d.id} className="border-b hover:bg-gray-50">
										<td className="p-3">{d.name}</td>
										<td className="p-3">{d.edificio}</td>
                                        <td className="p-3">{d.piso}</td>
										<td className="p-3">{d.estado}</td>
										<td className="p-3">
											{token ? (
												<button
													onClick={() => handleDashboard(d.id)}
													className="bg-blue-600 text-white px-4 py-1 rounded cursor-pointer hover:bg-blue-700"
												>
													View
												</button>
											) : (
												<span className="text-gray-500 text-sm italic">Log in to do that</span>
											)}
										</td>
									</tr>
								))}
							</tbody>
						</table>
					</div>

					<div className="flex items-center gap-4 mt-6">
						<button
							disabled={page === 1 || loading}
							onClick={() => handleSearch(undefined, page - 1)}
							className="bg-gray-500 text-white px-4 py-1 rounded disabled:opacity-50 hover:bg-gray-600"
						>
							Anterior
						</button>
						<span className="font-semibold">Página {page} de {totalPages}</span>
						<button
							disabled={page >= totalPages || loading}
							onClick={() => handleSearch(undefined, page + 1)}
							className="bg-gray-500 text-white px-4 py-1 rounded disabled:opacity-50 hover:bg-gray-600"
						>
							Siguiente
						</button>
					</div>
				</>
			)}
		</div>
	);
}