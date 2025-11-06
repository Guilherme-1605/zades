import React, { useState, useEffect } from "react";
import { Truck, Package, CheckCircle, ClipboardList } from "lucide-react";
import estilos from "./AndamentoPedido.module.css";
import Topo from "../components/Topo";
import Footer from "../components/Footer";

export default function AndamentoPedido() {
  const [etapa, setEtapa] = useState(1);

  useEffect(() => {
    const interval = setInterval(() => {
      setEtapa((prev) => (prev < 4 ? prev + 1 : prev));
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const etapas = [
    { nome: "Pedido Recebido", icone: <ClipboardList size={28} /> },
    { nome: "Em Separação", icone: <Package size={28} /> },
    { nome: "Enviado", icone: <Truck size={28} /> },
    { nome: "Entregue", icone: <CheckCircle size={28} /> },
  ];

  return (
    <><Topo />  
    <div className={estilos.container}>
     
      <h1 className={estilos.titulo}>Andamento do Pedido</h1>

      <div className={estilos.progresso}>
        <div
          className={estilos.barra}
          style={{ width: `${(etapa - 1) * 33.3}%` }}
        ></div>

        <div className={estilos.etapas}>
          {etapas.map((e, index) => (
            <div
              key={index}
              className={`${estilos.etapa} ${
                index < etapa ? estilos.ativa : ""
              }`}
            >
              <div className={estilos.icone}>{e.icone}</div>
              <p>{e.nome}</p>
            </div>
          ))}
        </div>
      </div>

      {etapa === 4 && (
        <p className={estilos.msgFinal}>✅ Pedido entregue com sucesso!</p>
      )}
    </div>
    <Footer /></>
  );
}
