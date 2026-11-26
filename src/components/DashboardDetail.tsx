import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../../../examen-final/src/api";

interface UserData {
	name: string;
	email: string;
}

export default function DashboardDetail() {
	const { id } = useParams();
	const [dashboard, setDashboard] = useState<any>(null);
	const navigate = useNavigate();

	useEffect(() => {
		api.get(`/locations/${id}`)
			.then((res) => setDashboard(res.data))
			.catch(() => navigate("/locations"));
	}, [id, navigate]);

	if (!dashboard) return <p className="text-center mt-10">Cargando...</p>;

	return (
		<div className="max-w-md mx-auto mt-10 bg-slate-200 p-6 rounded-xl">
			<h2 className="text-xl font-bold mb-4">Detalles de Operación #{dashboard.id}</h2>
			<p><strong>Nombre:</strong> {dashboard.name}</p>
			<p><strong>Edificio:</strong> {dashboard.edificio}</p>
            <p><strong>Piso:</strong> {dashboard.piso}</p>
            <p><strong>Estado:</strong> {dashboard.estado}</p>
            <p><strong>Descripción:</strong> {dashboard.descripcion}</p>
			<button onClick={() => navigate(-1)} className="mt-4 bg-gray-500 text-white px-4 py-2 rounded">
				Atrás
			</button>
		</div>
	);
}