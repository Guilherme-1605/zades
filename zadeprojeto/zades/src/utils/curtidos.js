//Pega os itens curtidos no localStorage
export function getCurtidos() {
  try {
    return JSON.parse(localStorage.getItem("curtidos")) || [];
  } catch (e) {
    console.error("Erro ao ler curtidos:", e);
    return [];
  }
}

//Adiciona ou remove curtida
export function toggleCurtida(produto) {
  let curtidos = getCurtidos();
  const existe = curtidos.some((p) => p.id === produto.id);

  if (existe) {
    curtidos = curtidos.filter((p) => p.id !== produto.id);
  } else {
    curtidos.push(produto);
  }

  localStorage.setItem("curtidos", JSON.stringify(curtidos));
  return curtidos;
}

//Remove um curtido específico
export function removerCurtido(id) {
  let curtidos = getCurtidos().filter((p) => p.id !== id);
  localStorage.setItem("curtidos", JSON.stringify(curtidos));
  return curtidos;
}
