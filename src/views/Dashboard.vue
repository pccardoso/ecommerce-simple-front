<template>
  <div class="p-6">
    <h1 class="text-2xl font-bold text-gray-800 mb-6">Bem-vindo, Feirante!</h1>
    
    <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      <div class="bg-white p-6 rounded-lg shadow text-center">
        <div class="text-4xl mb-2">👟</div>
        <div class="text-2xl font-bold">{{ totalProdutos }}</div>
        <div class="text-gray-500">Produtos Cadastrados</div>
        <router-link to="/produtos" class="text-primary text-sm mt-4 inline-block">Ver todos</router-link>
      </div>
      
      <div class="bg-white p-6 rounded-lg shadow text-center">
        <div class="text-4xl mb-2">💰</div>
        <div class="text-2xl font-bold">R$ {{ totalVendasHoje.toFixed(2) }}</div>
        <div class="text-gray-500">Vendas de Hoje</div>
        <router-link to="/relatorios" class="text-primary text-sm mt-4 inline-block">Ver detalhes</router-link>
      </div>

      <div class="bg-white p-6 rounded-lg shadow text-center">
        <div class="text-4xl mb-2">⚡</div>
        <router-link to="/vendas" class="btn-secondary w-full py-3 inline-block">NOVA VENDA RÁPIDA</router-link>
        <div class="text-xs text-gray-400 mt-2">Venda em menos de 1 minuto</div>
      </div>
    </div>

    <div class="bg-white p-6 rounded-lg shadow">
      <h2 class="text-xl font-bold mb-4">Dicas de Uso</h2>
      <ul class="list-disc list-inside space-y-2 text-gray-600">
        <li>Cadastre suas <strong>Categorias</strong> primeiro (ex: Masculino, Feminino, Infantil).</li>
        <li>Adicione seus <strong>Produtos</strong> com código e preço.</li>
        <li>Use a tela <strong>Vender Agora</strong> para registrar vendas rapidamente durante a feira.</li>
        <li>Acompanhe o faturamento em tempo real nos <strong>Relatórios</strong>.</li>
      </ul>
    </div>
  </div>
</template>

<script>
import { storage } from '../store/storage';

export default {
  name: 'DashboardPage',
  data() {
    return {
      totalProdutos: 0,
      totalVendasHoje: 0
    };
  },
  mounted() {
    const produtos = storage.getProdutos();
    this.totalProdutos = produtos.length;
    
    const hoje = new Date().toISOString().substr(0, 10);
    const vendas = storage.getVendas();
    this.totalVendasHoje = vendas
      .filter(v => v.data.startsWith(hoje))
      .reduce((acc, v) => acc + v.total, 0);
  }
};
</script>
