import { useState } from "react";
import type { FormEvent } from "react";
import { useNavigate, Link } from "react-router-dom";
import api, { errorMessage } from "../api";

interface RegisterData {
	name: string;
	email: string;
	password: string;
}

const inputClass =
	"w-full border-2 border-gray-500 rounded-full px-4 py-1 mb-2 bg-white";

export default function Register() {
	const [registerData, setRegisterData] = useState<RegisterData>({
		name: "",
		email: "",
		password: "",
	});
	const [error, setError] = useState("");
	const [success, setSuccess] = useState(false);
	const [loading, setLoading] = useState(false);
	const navigate = useNavigate();

	async function handleSubmit(e: FormEvent<HTMLFormElement>) {
		e.preventDefault();
		setError("");
		setSuccess(false);

		const cleanName = registerData.name.trim();
		const cleanEmail = registerData.email.trim();
		const cleanPassword = registerData.password.trim();

		if (!cleanName || !cleanEmail || !cleanPassword) {
			setError("Todos los campos son obligatorios");
			return;
		}

		if (cleanName.length > 100) {
			setError("El nombre debe tener como mucho 100 caracteres");
			return;
		}

		if (cleanPassword.length < 8 || cleanPassword.length > 72) {
			setError("La contraseña debe tener entre 8 y 72 caracteres");
			return;
		} setLoading(true);
			try { 
				await api.post("/users/register", {
					name: cleanName,
					email: cleanEmail,
					password: cleanPassword,
				});
				
				setSuccess(true);
				setTimeout(() => navigate("/login"), 1500);
			} catch (err) {
				setError(errorMessage(err));
			} finally {
				setLoading(false);
			}
	}

	return (
		<div className="size-full flex justify-center items-center">
			<article className="w-full sm:w-4/5 md:w-3/5 lg:w-2/5 bg-stone-700 sm:rounded-xl sm:my-5 px-10 py-4 flex flex-col items-center">
				<h1 className="text-2xl font-bold mb-3">Formulario de Registro</h1>

				<form onSubmit={handleSubmit} className="w-full">
					<section className="w-full sm:flex justify-between">
						<div className="w-full sm:mr-2 flex flex-col">
							<label htmlFor="nombre" className="font-bold">
								Nombre:
							</label>
							<input
								type="text"
								id="nombre"
								name="nombre"
								required
								className={inputClass}
								onChange={(e) =>
									setRegisterData({ ...registerData, name: e.target.value })
								}
							/>
						</div>
					</section>

					<section className="w-full flex flex-col">
						<label htmlFor="correo" className="font-bold">
							Correo:
						</label>
						<input
							type="correo"
							id="correo"
							name="correo"
							required
							className={inputClass}
							onChange={(e) =>
								setRegisterData({ ...registerData, email: e.target.value })
							}
						/>
					</section>

					<section className="w-full flex flex-col">
						<label htmlFor="contraseña" className="font-bold">
							Contraseña:
						</label>
						<input
							type="contraseña"
							id="contraseña"
							name="contraseña"
							required
							className={inputClass}
							onChange={(e) =>
								setRegisterData({ ...registerData, password: e.target.value })
							}
						/>
					</section>

					<section className="w-full flex justify-center">
						<button
							type="submit"
							className="bg-gray-500 px-10 mt-1 py-1 rounded-full text-white font-bold cursor-pointer"
						>
							Enviar
						</button>
					</section>

					<section>
						¿Ya tiene cuenta?{" "}
						<Link
							to="/login"
							className="font-medium text-foreground underline"
						>
						Iniciar sesión
						</Link>
					</section>
				</form>

				{error && (
					<p className="mt-4 font-bold text-red-700" role="alert">
						{error}
					</p>
					)}


				{success && (
					<p className="mt-4 font-bold text-green-700" role="status">
						Formulario registrado, {registerData.name || "estudiante"}.
					</p>
				)}
			</article>
		</div>
	);
}