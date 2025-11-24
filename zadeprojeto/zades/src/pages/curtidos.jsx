import React, { useEffect, useState } from "react";
import { getCurtidos, removerCurtido } from "../utils/curtidos";
import styles from "./Curtidos.module.css"; // <-- arquivo CSS que você já mostrou

export default function CurtidosPage() {
  const [curtidos, setCurtidos] = useState([]);

  useEffect(() => {
    setCurtidos(getCurtidos());
  }, []);

  function handleRemover(id) {
    const novos = removerCurtido(id);
    setCurtidos(novos);
  }

  return (
    <div className={styles.container}>
      <h1 className={styles.titulo}>Produtos Curtidos</h1>

      {curtidos.length === 0 && (
        <p style={{ textAlign: "center", marginTop: "30px" }}>
          Você ainda não curtiu nenhum produto.
        </p>
      )}

      <div className={styles.gridProdutos}>
        {curtidos.map((item) => (
          <div key={item.id} className={styles.cardProduto}>
            
            <button
              className={styles.botaoCurtir}
              onClick={() => handleRemover(item.id)}
            >
              <i className={`${styles.iconeCurtirPreenchido} fas fa-heart`}></i>
            </button>

            <img
              src={item.imagem}
              alt={item.nome}
              className={styles.imgProduto}
            />

            <h2>{item.nome}</h2>
            <p className={styles.preco}>R$ {item.preco}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
