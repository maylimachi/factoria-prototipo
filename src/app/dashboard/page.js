"use client";

import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";

export default function Dashboard() {
  const router = useRouter();
  const messagesEndRef = useRef(null);
  
  const [currentView, setCurrentView] = useState("chat");
  const [inputValue, setInputValue] = useState("");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false); // Nuevo estado para el menú en celular
  
  const [messages, setMessages] = useState([
    {
      role: "ai",
      type: "text",
      content: "SISTEMA INICIADO. Acceso a bases de datos corporativas sincronizado. Seleccione un módulo lateral para un reporte rápido o ingrese su consulta cuantitativa.",
    }
  ]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (currentView === "chat") {
      scrollToBottom();
    }
  }, [messages, currentView]);

  const mockDatabase = {
    "RRHH": {
      titulo: "Reporte Ejecutivo: Recursos Humanos",
      descripcion: "Análisis automático generado con datos del sistema central de RRHH.",
      metricas: [
        { label: "Asistencia Global", valor: "98.2%", estado: "positivo", extra: "vs 95% mes anterior" },
        { label: "Rotación de Personal", valor: "2.1%", estado: "negativo", extra: "Alerta: Superior al promedio" },
        { label: "Horas Extra Acumuladas", valor: "450 hs", estado: "neutral", extra: "En rango esperado" },
        { label: "Capacitaciones Completadas", valor: "124", estado: "positivo", extra: "Meta trimestral alcanzada" }
      ]
    },
    "Marketing": {
      titulo: "Reporte Ejecutivo: Marketing y Ventas",
      descripcion: "Rendimiento de campañas y métricas de adquisición en tiempo real.",
      metricas: [
        { label: "Nuevos Leads (Mes)", valor: "1,204", estado: "positivo", extra: "+15% crecimiento" },
        { label: "Costo por Adquisición (CPA)", valor: "$45.50", estado: "positivo", extra: "Debajo del límite de $50" },
        { label: "Tasa de Conversión", valor: "3.4%", estado: "neutral", extra: "Estable" },
        { label: "Retorno de Inversión (ROI)", valor: "142%", estado: "positivo", extra: "Óptimo" }
      ]
    },
    "Operaciones": {
      titulo: "Reporte Ejecutivo: Operaciones y Logística",
      descripcion: "Estado de la cadena de suministro y eficiencia operativa.",
      metricas: [
        { label: "Eficiencia de Línea", valor: "94%", estado: "positivo", extra: "Operación normal" },
        { label: "Tiempo de Inactividad", valor: "12 min", estado: "negativo", extra: "Falla reportada en sector B" },
        { label: "Entregas a Tiempo", valor: "89%", estado: "negativo", extra: "Alerta de retrasos" },
        { label: "Costo Operativo Diario", valor: "$12,400", estado: "neutral", extra: "Dentro del presupuesto" }
      ]
    },
    "Administración": {
      titulo: "Reporte Ejecutivo: Administración y Finanzas",
      descripcion: "Resumen de flujo de caja y estado financiero central.",
      metricas: [
        { label: "Flujo de Caja Neto", valor: "+$45.2K", estado: "positivo", extra: "Liquidez asegurada" },
        { label: "Cuentas por Cobrar", valor: "$12.8K", estado: "neutral", extra: "3 facturas pendientes" },
        { label: "Gasto Operativo (OpEx)", valor: "$1.2M", estado: "neutral", extra: "Alineado con proyección" },
        { label: "Margen de Beneficio", valor: "24%", estado: "positivo", extra: "Supera meta del 20%" }
      ]
    }
  };

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    setMessages((prev) => [...prev, { role: "user", type: "text", content: inputValue }]);
    setInputValue("");

    setTimeout(() => {
      const textoMinuscula = inputValue.toLowerCase();
      
      if (textoMinuscula.includes("productividad") && textoMinuscula.includes("noviembre")) {
        setMessages((prev) => [...prev, { role: "ai", type: "report", content: "Análisis Cuantitativo: Productividad Noviembre 2025", data: { tendencia: "+12.4% (Global)", metricaPrincipal: "1,450 hs (Operativas)", alertas: "0", estado: "Óptimo" } }]);
      } 
      else if (textoMinuscula.includes("comparar") || (textoMinuscula.includes("marketing") && textoMinuscula.includes("ventas"))) {
        setMessages((prev) => [...prev, { role: "ai", type: "report", content: "Cruce de Datos: Marketing vs Ventas (Q3)", data: { tendencia: "Ventas superan Gasto", metricaPrincipal: "ROI: +142%", alertas: "1 (Presupuesto ajustado)", estado: "Rentable" } }]);
      }
      else if (textoMinuscula.includes("anomalía") || textoMinuscula.includes("ausentismo") || textoMinuscula.includes("alertas")) {
        setMessages((prev) => [...prev, { role: "ai", type: "report", content: "Detección de Anomalías: Registro de RRHH", data: { tendencia: "Pico Inusual (Día 14)", metricaPrincipal: "15 ausencias simultáneas", alertas: "Crítica", estado: "Requiere Revisión" } }]);
      }
      else if (textoMinuscula.includes("proyección") || textoMinuscula.includes("inventario") || textoMinuscula.includes("stock")) {
        setMessages((prev) => [...prev, { role: "ai", type: "report", content: "Proyección Predictiva: Niveles de Inventario", data: { tendencia: "Quiebre en 14 días", metricaPrincipal: "Capacidad al 22%", alertas: "1 (Abastecimiento urgente)", estado: "Crítico" } }]);
      }
      else {
        setMessages((prev) => [...prev, { role: "ai", type: "text", content: "ERROR 403: Solicitud no reconocida. FactorIA procesa exclusivamente datos cuantitativos (ej: Productividad mensual, comparar áreas, anomalías, proyección de stock)." }]);
      }
    }, 1000);
  };

  const handleLogout = () => {
    router.push("/");
  };

  // Función para cambiar de vista y cerrar el menú en celular automáticamente
  const changeViewAndCloseMenu = (view) => {
    setCurrentView(view);
    setIsMobileMenuOpen(false);
  };

  return (
    <div className="h-screen w-full bg-zinc-950 flex font-sans text-zinc-100 selection:bg-orange-500 selection:text-white overflow-hidden relative">
      
      {/* FONDO OSCURO PARA CELULARES (Se muestra solo si el menú está abierto) */}
      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-black/80 z-40 md:hidden" 
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* BARRA LATERAL (SIDEBAR) - Ahora es responsive */}
      <aside className={`absolute md:relative z-50 w-64 h-full bg-zinc-900 border-r border-zinc-800 flex flex-col justify-between transform transition-transform duration-300 ${isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"} md:translate-x-0`}>
        <div>
          <div className="p-6 border-b border-zinc-800 flex justify-between items-center">
            <div>
              <h2 className="text-xl font-bold tracking-widest uppercase">
                Factor<span className="text-orange-500">IA</span>
              </h2>
              <p className="text-[10px] text-zinc-500 tracking-widest mt-1">NÚCLEO CENTRAL</p>
            </div>
            {/* Botón para cerrar menú en celular */}
            <button onClick={() => setIsMobileMenuOpen(false)} className="md:hidden text-zinc-400 hover:text-white">
              ✕
            </button>
          </div>
          
          <nav className="p-4 flex flex-col gap-2">
            <button 
              onClick={() => changeViewAndCloseMenu("chat")}
              className={`text-left px-4 py-3 text-sm font-bold border-l-2 uppercase tracking-wide transition-all duration-200 ${
                currentView === "chat" 
                  ? "bg-zinc-800 border-orange-500 text-white" 
                  : "text-zinc-400 border-transparent hover:text-white hover:bg-zinc-800 hover:border-zinc-500"
              }`}
            >
              Terminal IA
            </button>

            <p className="text-xs text-zinc-600 font-bold tracking-wider mt-4 mb-2 px-4">REPORTES POR ÁREA</p>
            
            {["RRHH", "Marketing", "Operaciones", "Administración"].map((modulo) => (
              <button 
                key={modulo}
                onClick={() => changeViewAndCloseMenu(modulo)}
                className={`text-left px-4 py-3 text-sm border-l-2 uppercase tracking-wide transition-all duration-200 ${
                  currentView === modulo 
                    ? "bg-zinc-800 border-orange-500 text-white" 
                    : "text-zinc-400 border-transparent hover:text-white hover:bg-zinc-800 hover:border-zinc-500"
                }`}
              >
                {modulo}
              </button>
            ))}
          </nav>
        </div>

        <div className="p-4 border-t border-zinc-800">
          <button 
            onClick={handleLogout}
            className="w-full text-left px-4 py-3 text-sm text-zinc-500 hover:text-red-400 hover:bg-zinc-800 transition-all duration-200 uppercase tracking-wide flex justify-between items-center"
          >
            Cerrar Sesión <span>✕</span>
          </button>
        </div>
      </aside>

      {/* ÁREA PRINCIPAL DINÁMICA */}
      <main className="flex-1 flex flex-col relative h-full overflow-hidden w-full">
        
        {/* CABECERA RESPONSIVE */}
        <header className="h-20 border-b border-zinc-800 bg-zinc-900/50 flex items-center justify-between px-4 md:px-8 flex-shrink-0">
          <div className="flex items-center gap-3 md:gap-0">
            {/* Menú Hamburguesa para Celular */}
            <button 
              onClick={() => setIsMobileMenuOpen(true)} 
              className="md:hidden text-zinc-400 hover:text-white mr-2"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path>
              </svg>
            </button>
            
            <div>
              <h3 className="text-xs md:text-sm font-bold text-white uppercase tracking-widest">
                {currentView === "chat" ? "Terminal de Consultas" : `Módulo: ${currentView}`}
              </h3>
              <p className="text-[10px] md:text-xs text-green-500 flex items-center gap-2 mt-1">
                <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span> Sistema en línea
              </p>
            </div>
          </div>
          <div className="text-[10px] md:text-xs text-zinc-500 font-mono hidden sm:block">
            {new Date().toLocaleDateString()}
          </div>
        </header>

        {currentView === "chat" ? (
          
          <div className="flex-1 flex flex-col overflow-hidden w-full">
            <div className="flex-1 overflow-y-auto p-4 md:p-8 flex flex-col gap-6">
              {messages.map((msg, index) => (
                <div key={index} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                  <div className={`max-w-[90%] md:max-w-2xl border p-3 md:p-4 ${
                    msg.role === "user" 
                      ? "bg-zinc-800 border-zinc-700 text-right" 
                      : "bg-zinc-900 border-orange-500/30 border-l-4 border-l-orange-500 shadow-lg"
                  }`}>
                    <p className="text-[10px] text-zinc-500 mb-1 md:mb-2 uppercase tracking-widest">
                      {msg.role === "user" ? "Usuario (Saporiti)" : "FactorIA (Motor Analítico)"}
                    </p>
                    {msg.type === "text" && (
                      <p className="text-xs md:text-sm leading-relaxed text-zinc-300">{msg.content}</p>
                    )}
                    {msg.type === "report" && msg.data && (
                      <div className="mt-2">
                        <p className="text-xs md:text-sm font-bold text-white mb-3 md:mb-4 uppercase border-b border-zinc-800 pb-2">{msg.content}</p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 md:gap-4">
                          <div className="bg-zinc-950 border border-zinc-800 p-2 md:p-3">
                            <p className="text-[10px] md:text-xs text-zinc-500 uppercase">Tendencia</p>
                            <p className="text-base md:text-xl font-bold text-green-400">{msg.data.tendencia}</p>
                          </div>
                          <div className="bg-zinc-950 border border-zinc-800 p-2 md:p-3">
                            <p className="text-[10px] md:text-xs text-zinc-500 uppercase">Métrica Clave</p>
                            <p className="text-base md:text-xl text-white font-bold">{msg.data.metricaPrincipal}</p>
                          </div>
                          <div className="bg-zinc-950 border border-zinc-800 p-2 md:p-3">
                            <p className="text-[10px] md:text-xs text-zinc-500 uppercase">Alertas</p>
                            <p className="text-base md:text-xl font-bold text-zinc-400">{msg.data.alertas}</p>
                          </div>
                          <div className="bg-zinc-950 border border-zinc-800 p-2 md:p-3">
                            <p className="text-[10px] md:text-xs text-zinc-500 uppercase">Estado</p>
                            <p className="text-base md:text-xl text-blue-400 font-bold">{msg.data.estado}</p>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            {/* ZONA DE INPUT RESPONSIVE */}
            <div className="p-3 md:p-6 bg-zinc-900 border-t border-zinc-800 flex-shrink-0 w-full">
              <form onSubmit={handleSendMessage} className="flex gap-2 md:gap-4 max-w-4xl mx-auto w-full">
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder="Ej: Proyección de inventario"
                  className="flex-1 min-w-0 bg-zinc-950 border border-zinc-700 text-white p-3 md:p-4 outline-none focus:border-orange-500 transition-colors text-xs md:text-sm"
                />
                <button
                  type="submit"
                  disabled={!inputValue.trim()}
                  className="bg-orange-600 hover:bg-orange-500 disabled:bg-zinc-800 disabled:text-zinc-600 text-white px-4 md:px-8 font-bold uppercase tracking-widest text-xs md:text-sm transition-colors border border-orange-500 whitespace-nowrap"
                >
                  Procesar
                </button>
              </form>
            </div>
          </div>

        ) : (

          <div className="flex-1 overflow-y-auto p-4 md:p-8 bg-zinc-950 w-full">
            <div className="max-w-5xl mx-auto">
              <div className="mb-6 md:mb-8 border-b border-zinc-800 pb-4 md:pb-6">
                <h1 className="text-xl md:text-3xl font-bold text-white uppercase tracking-widest mb-1 md:mb-2">
                  {mockDatabase[currentView]?.titulo}
                </h1>
                <p className="text-xs md:text-sm text-zinc-400">
                  {mockDatabase[currentView]?.descripcion}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                {mockDatabase[currentView]?.metricas.map((metrica, index) => (
                  <div key={index} className="bg-zinc-900 border border-zinc-800 p-4 md:p-6 relative overflow-hidden group hover:border-zinc-600 transition-colors">
                    <div className="absolute top-0 left-0 w-1 h-full bg-zinc-800 group-hover:bg-orange-500 transition-colors"></div>
                    <div>
                      <p className="text-[10px] md:text-xs text-zinc-500 uppercase tracking-widest mb-1 md:mb-2">{metrica.label}</p>
                      <p className={`text-3xl md:text-5xl font-bold tracking-tight mb-2 md:mb-4 ${
                        metrica.estado === "positivo" ? "text-green-400" :
                        metrica.estado === "negativo" ? "text-red-400" : "text-white"
                      }`}>
                        {metrica.valor}
                      </p>
                    </div>
                    <div className="pt-3 md:pt-4 border-t border-zinc-800">
                      <p className="text-[10px] md:text-xs text-zinc-400 uppercase tracking-wider">{metrica.extra}</p>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="mt-6 md:mt-10 p-3 md:p-4 border border-zinc-800 flex items-center gap-3 md:gap-4 bg-zinc-900/50">
                <div className="w-6 h-6 md:w-8 md:h-8 flex-shrink-0 flex items-center justify-center bg-orange-500/20 text-orange-500 font-bold text-xs md:text-base">i</div>
                <p className="text-[10px] md:text-xs text-zinc-400 leading-relaxed">
                  Datos procesados automáticamente por FactorIA. Para consultas personalizadas, regrese a la <button onClick={() => changeViewAndCloseMenu("chat")} className="text-orange-500 hover:underline">Terminal IA</button>.
                </p>
              </div>

            </div>
          </div>
        )}

      </main>
    </div>
  );
}