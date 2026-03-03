import React, {useState, useEffect} from "react";

const ChartPlaceholder: React.FC = () => {
  const [data, setData] = useState<number[]>([]);

  useEffect(() => {
    const interval = setInterval(() => {
      setData(prev => [...prev.slice(-19), Math.floor(Math.random() * 100)]);
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return(
    <div className="chartplaceholder">
        <h3>Grafico de prueba</h3>
        <p>{data.join(", ")}</p>
    </div>
  );
};

export default ChartPlaceholder;
