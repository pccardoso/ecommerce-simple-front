const STORAGE_KEYS = {
  CATEGORIAS: 'sandalias_categorias',
  PRODUTOS: 'sandalias_produtos',
  VENDAS: 'sandalias_vendas'
};

export const storage = {
  get(key) {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : [];
  },
  save(key, data) {
    localStorage.setItem(key, JSON.stringify(data));
  },
  
  // Categorias
  getCategorias() { return this.get(STORAGE_KEYS.CATEGORIAS); },
  saveCategorias(data) { this.save(STORAGE_KEYS.CATEGORIAS, data); },
  
  // Produtos
  getProdutos() { return this.get(STORAGE_KEYS.PRODUTOS); },
  saveProdutos(data) { this.save(STORAGE_KEYS.PRODUTOS, data); },
  
  // Vendas
  getVendas() { return this.get(STORAGE_KEYS.VENDAS); },
  saveVendas(data) { this.save(STORAGE_KEYS.VENDAS, data); }
};
