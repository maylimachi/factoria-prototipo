"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Login() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    
    // Simulación de login para el prototipo
    if (username.toLowerCase() === "saporiti" && password === "12345678") {
      setError("");
      // Redirige a la carpeta dashboard que creamos antes
      router.push("/dashboard"); 
    } else {
      setError("Credenciales incorrectas. Acceso denegado.");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-zinc-950 font-sans">
      
      {/* Contenedor principal con geometría exacta (sin bordes redondeados) */}
      <div className="w-full max-w-md bg-zinc-900 border border-zinc-800 p-8 shadow-2xl relative overflow-hidden">
        
        {/* Detalle geométrico naranja en la parte superior */}
        <div className="absolute top-0 left-0 w-full h-1.5 bg-orange-500"></div>

        {/* Encabezado del Login */}
        <div className="mb-10 text-center">
          <h1 className="text-3xl font-bold text-white tracking-widest uppercase mb-2">
            Factor<span className="text-orange-500">IA</span>
          </h1>
          <p className="text-xs text-zinc-400 tracking-widest uppercase border-t border-zinc-800 pt-2 inline-block">
            Acceso Restringido • Datos Internos
          </p>
        </div>

        {/* Formulario */}
        <form onSubmit={handleLogin} className="flex flex-col gap-6">
          
          <div className="flex flex-col gap-2">
            <label className="text-xs text-zinc-400 uppercase tracking-wider">
              ID de la empresa
            </label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Ingrese nombre de empresa"
              className="bg-zinc-950 border border-zinc-700 text-white p-3 outline-none focus:border-orange-500 transition-colors duration-300"
              required
            />
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-xs text-zinc-400 uppercase tracking-wider">
              Clave de Acceso
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="bg-zinc-950 border border-zinc-700 text-white p-3 outline-none focus:border-orange-500 transition-colors duration-300"
              required
            />
          </div>

          {/* Mensaje de error si la clave no es 1234 */}
          {error && (
            <div className="bg-red-950/50 border-l-4 border-red-500 text-red-400 p-3 text-sm">
              {error}
            </div>
          )}

          <button
            type="submit"
            className="mt-4 bg-orange-600 hover:bg-orange-500 text-white font-bold py-3 uppercase tracking-widest text-sm transition-colors duration-300 border border-orange-500 hover:border-orange-400"
          >
            Iniciar Sesión
          </button>
        </form>

        {/* Pie de página corporativo */}
        <div className="mt-8 text-center">
          <p className="text-[10px] text-zinc-600 uppercase tracking-widest">
            Uso exclusivo corporativo. Toda actividad está siendo monitoreada.
          </p>
        </div>
      </div>
      
      {/* Detalles geométricos de fondo (decoración) */}
      <div className="fixed top-10 left-10 w-24 h-24 border border-zinc-800/50 rotate-45 pointer-events-none -z-10"></div>
      <div className="fixed bottom-10 right-10 w-40 h-40 border border-zinc-800/50 rotate-12 pointer-events-none -z-10"></div>
    </div>
  );
}
