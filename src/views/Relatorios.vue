<template>
  <div class="p-6">
    <h1 class="text-2xl font-bold text-gray-800 mb-6">Relatório de Vendas</h1>

    <!-- Filtros e Resumo -->
    <div class="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
      <div class="bg-white p-4 rounded-lg shadow border-l-4 border-primary">
        <div class="text-sm text-gray-500 uppercase">Total Hoje</div>
        <div class="text-2xl font-bold">R$ {{ totalHoje.toFixed(2) }}</div>
      </div>
      <div v-for="(valor, tipo) in totalPorTipo" :key="tipo" class="bg-white p-4 rounded-lg shadow border-l-4 border-secondary">
        <div class="text-sm text-gray-500 uppercase">{{ tipo }}</div>
        <div class="text-2xl font-bold">R$ {{ valor.toFixed(2) }}</div>
      </div>
    </div>

    <!-- Lista de Vendas -->
    <div class="bg-white rounded-lg shadow overflow-hidden">
      <div class="p-4 border-b bg-gray-50 flex justify-between items-center">
        <h2 class="font-bold">Vendas do Dia</h2>
        <input type="date" v-model="filtroData" class="border rounded px-2 py-1 text-sm">
      </div>
      <table class="min-w-full divide-y divide-gray-200">
        <thead class="bg-gray-50">
          <tr>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Hora</th>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Itens</th>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Pagamento</th>
            <th class="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Total</th>
          </tr>
        </thead>
        <tbody class="bg-white divide-y divide-gray-200">
          <tr v-for="venda in vendasFiltradas" :key="venda.id">
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{{ formatHora(venda.data) }}</td>
            <td class="px-6 py-4 text-sm">
              <div v-for="item in venda.itens" :key="item.id">{{ item.nome }}</div>
            </td>
            <td class="px-6 py-4 whitespace-nowrap">
              <span class="px-2 py-1 text-xs font-semibold rounded-full bg-blue-100 text-blue-800">
                {{ venda.formaPagamento }}
              </span>
            </td>
            <td class="px-6 py-4 whitespace-nowrap text-right font-bold">R$ {{ venda.total.toFixed(2) }}</td>
          </tr>
          <tr v-if="vendasFiltradas.length === 0">
            <td colspan="4" class="px-6 py-10 text-center text-gray-500">Nenhuma venda encontrada para esta data.</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script>
import { storage } from '../store/storage';

export default {
  name: 'RelatoriosPage',
  data() {
    return {
      vendas: [],
      filtroData: new Date().toISOString().substr(0, 10)
    };
  },
  computed: {
    vendasFiltradas() {
      return this.vendas.filter(v => v.data.startsWith(this.filtroData))
        .sort((a, b) => new Date(b.data) - new Date(a.data));
    },
    totalHoje() {
      return this.vendasFiltradas.reduce((acc, v) => acc + v.total, 0);
    },
    totalPorTipo() {
      const tipos = { 'Dinheiro': 0, 'Cartão': 0, 'Pix': 0 };
      this.vendasFiltradas.forEach(v => {
        if (tipos[v.formaPagamento] !== undefined) {
          tipos[v.formaPagamento] += v.total;
        } else {
          if (!tipos['Outro']) tipos['Outro'] = 0;
          tipos['Outro'] += v.total;
        }
      });
      return tipos;
    }
  },
  mounted() {
    this.vendas = storage.getVendas();
  },
  methods: {
    formatHora(dateStr) {
      const d = new Date(dateStr);
      return d.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
    }
  }
};
</script>
