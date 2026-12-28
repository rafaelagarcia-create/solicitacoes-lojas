function renderProvItem(solId,p,i){
  return '<div class="detail-item" style="gap:8px">' +
    '<div style="flex:1"><div style="font-weight:600">' + p.nome + '</div><span class="sku-tag">SKU ' + p.codigo + '</span></div>' +
    '<span class="qty-tag">Qtd ' + p.qtd + '</span>' +
    '<button class="btn-delete" style="font-size:15px" title="Remover item" onclick="removeProvItem(\'' + solId + '\',' + i + ')">✕</button>' +
  '</div>';
}

function renderEmbItem(solId,e,i){
  return '<div class="detail-item" style="gap:8px">' +
    '<span style="flex:1;font-weight:500">' + e.item + '</span>' +
    '<span class="qty-tag">Qtd ' + e.qtd + '</span>' +
    '<button class="btn-delete" style="font-size:15px" title="Remover item" onclick="removeEmbItem(\'' + solId + '\',' + i + ')">✕</button>' +
  '</div>';
}