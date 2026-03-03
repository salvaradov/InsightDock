
import React, {useState, useEffect} from "react";
import Plot from "react-plotly.js";
import Alert from "./Alert";

interface AlertItem {
  value: number;
  timestamp: string;
}

const LineChart: React.FC = () => {
  const [cpuData, setCpuData] = useState<number[]>([]);
  const [memoryData, setMemoryData] = useState<number[]>([]);
  const [trafficData, setTrafficData] = useState<number[]>([]);
  const [alerts, setAlerts] = useState<AlertItem[]>([]);
  const threshold = 80;

  useEffect(() => {
    const ws = new WebSocket("ws://localhost:8000");

    ws.onmessage = (event) => {
      const { cpu, memory, traffic, timestamp } = JSON.parse(event.data);

      // 🔹 Guardar los últimos 20 valores de cada métrica
        setCpuData(prev => [...prev.slice(-19), cpu]);
        setMemoryData(prev => [...prev.slice(-19), memory]);
        setTrafficData(prev => [...prev.slice(-19), traffic]);


      // 🔹 Generar alerta si CPU o Memoria pasan el threshold
      if (cpu > threshold || memory > threshold) {
        const newAlert: AlertItem = {
          value: cpu > threshold ? cpu : memory,
          timestamp: new Date(timestamp).toLocaleTimeString(),
        };
        setAlerts((prev) => [...prev.slice(-9), newAlert]);
      }
    };

    ws.onopen = () => console.log("✅ Conectado al WebSocket");
    ws.onclose = () => console.log("❌ Desconectado del WebSocket");

    return () => ws.close();
  }, []);

  const latestCpu = cpuData[cpuData.length - 1] || 0;

  return (
    <div style={{ background: "#fff", padding: "1rem" }}>
      <h3>Monitoreo del sistema</h3>

      <p>CPU: {cpuData.join(", ")}</p>
      <p>MEM: {memoryData.join(", ")}</p>
      <p>NET: {trafficData.join(", ")}</p>

      <Alert latestValue={latestCpu} threshold={threshold}></Alert>

      {/* 🔹 Gráfico CPU */}
      <div style={{ height: 300, marginBottom: "2rem" }}>
        <Plot
          data={[
            {
              x: cpuData.map((_, i) => i + 1),
              y: cpuData,
              type: "scatter",
              mode: "lines+markers",
              marker: { color: "red" },
              line: { shape: "spline" },
            },
          ]}
          layout={{
            title: "Uso de CPU (%)",
            width: "100%",
            height: 300,
            margin: { t: 40, r: 20, l: 40, b: 40 },
            xaxis: { title: "Tiempo (s)" },
            yaxis: { title: "CPU %" },
          }}
          config={{ displayModeBar: false }}
        />
      </div>

      {/* 🔹 Gráfico Memoria */}
      <div style={{ height: 300, marginBottom: "2rem" }}>
        <Plot
          data={[
            {
              x: memoryData.map((_, i) => i + 1),
              y: memoryData,
              type: "scatter",
              mode: "lines+markers",
              marker: { color: "blue" },
              line: { shape: "spline" },
            },
          ]}
          layout={{
            title: "Uso de Memoria (%)",
            width: "100%",
            height: 300,
            margin: { t: 40, r: 20, l: 40, b: 40 },
            xaxis: { title: "Tiempo (s)" },
            yaxis: { title: "Memoria %" },
          }}
          config={{ displayModeBar: false }}
        />
      </div>

      {/* 🔹 Gráfico Tráfico */}
      <div style={{ height: 300 }}>
        <Plot
          data={[
            {
              x: trafficData.map((_, i) => i + 1),
              y: trafficData,
              type: "scatter",
              mode: "lines+markers",
              marker: { color: "green" },
              line: { shape: "spline" },
            },
          ]}
          layout={{
            title: "Tráfico de Red (Mbps)",
            width: "100%",
            height: 300,
            margin: { t: 40, r: 20, l: 40, b: 40 },
            xaxis: { title: "Tiempo (s)" },
            yaxis: { title: "Mbps" },
          }}
          config={{ displayModeBar: false }}
        />
      </div>

      {/* 🔹 Historial de alertas */}
      <div style={{ marginTop: "1rem" }}>
        <h4>Historial de alertas (últimas 10)</h4>
        <ul>
          {alerts.map((alert, index) => (
            <li key={index}>
              {alert.timestamp}: valor {alert.value} ⚠️
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default LineChart;