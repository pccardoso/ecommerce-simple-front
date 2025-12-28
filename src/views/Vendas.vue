<template>
  <div class="p-6">
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <!-- Coluna de Seleção de Produtos -->
      <div class="lg:col-span-2">
        <div class="bg-white p-4 rounded-lg shadow mb-6">
          <h2 class="text-xl font-bold mb-4">Nova Venda</h2>
          <div class="flex gap-2 mb-4">
            <input v-model="search" type="text" placeholder="Buscar produto por nome ou código..." class="input-field">
          </div>
          
          <div class="grid grid-cols-2 md:grid-cols-3 gap-4 max-h-[60vh] overflow-y-auto p-1">
            <div v-for="prod in filteredProdutos" :key="prod.id" 
                 @click="addToCart(prod)"
                 class="border rounded-lg p-3 cursor-pointer hover:border-primary hover:shadow-md transition-all bg-gray-50">
              <div class="font-bold text-sm truncate">{{ prod.nome }}</div>
              <div class="text-xs text-gray-500">{{ prod.codigo }}</div>
              <div class="text-primary font-bold mt-2">R$ {{ prod.preco.toFixed(2) }}</div>
            </div>
          </div>
        </div>
      </div>

      <!-- Coluna do Carrinho e Finalização -->
      <div class="lg:col-span-1">
        <div class="bg-white p-4 rounded-lg shadow sticky top-6">
          <h2 class="text-xl font-bold mb-4">Carrinho</h2>
          
          <div v-if="cart.length === 0" class="py-10 text-center text-gray-400">
            Carrinho vazio
          </div>
          
          <div v-else class="space-y-3 mb-6 max-h-[40vh] overflow-y-auto">
            <div v-for="(item, index) in cart" :key="index" class="flex justify-between items-center border-b pb-2">
              <div>
                <div class="text-sm font-medium">{{ item.nome }}</div>
                <div class="text-xs text-gray-500">R$ {{ item.preco.toFixed(2) }}</div>
              </div>
              <div class="flex items-center gap-2">
                <button @click="removeFromCart(index)" class="text-red-500 text-xs">Remover</button>
              </div>
            </div>
          </div>

          <div class="border-t pt-4 mb-6">
            <div class="flex justify-between text-lg font-bold">
              <span>Total:</span>
              <span class="text-primary">R$ {{ cartTotal.toFixed(2) }}</span>
            </div>
          </div>

          <div class="space-y-4">
            <label class="block text-sm font-medium">Forma de Pagamento</label>
            <div class="grid grid-cols-2 gap-2">
              <button v-for="tipo in tiposPagamento" :key="tipo"
                      @click="formaPagamento = tipo"
                      :class="['py-2 px-3 rounded text-sm font-medium border transition-all', 
                               formaPagamento === tipo ? 'bg-primary text-white border-primary' : 'bg-white text-gray-700 border-gray-300 hover:border-primary']">
                {{ tipo }}
              </button>
            </div>

            <button @click="finalizarVenda" 
                    :disabled="cart.length === 0 || !formaPagamento"
                    class="w-full btn-secondary py-4 text-lg mt-4 disabled:opacity-50 disabled:cursor-not-allowed">
              FINALIZAR VENDA (1 min)
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { storage } from '../store/storage';

export default {
  name: 'VendasPage',
  data() {
    return {
      produtos: [],
      search: '',
      cart: [],
      formaPagamento: '',
      tiposPagamento: ['Dinheiro', 'Cartão', 'Pix', 'Outro']
    };
  },
  computed: {
    filteredProdutos() {
      if (!this.search) return this.produtos;
      const s = this.search.toLowerCase();
      return this.produtos.filter(p => 
        p.nome.toLowerCase().includes(s) || 
        p.codigo.toLowerCase().includes(s)
      );
    },
    cartTotal() {
      return this.cart.reduce((acc, item) => acc + item.preco, 0);
    }
  },
  mounted() {
    this.produtos = storage.getProdutos();
  },
  methods: {
    addToCart(prod) {
      this.cart.push({ ...prod });
    },
    removeFromCart(index) {
      this.cart.splice(index, 1);
    },
    finalizarVenda() {
      if (this.cart.length === 0) return;
      
      const novaVenda = {
        id: Date.now(),
        data: new Date().toISOString(),
        itens: this.cart.map(i => ({ id: i.id, nome: i.nome, preco: i.preco })),
        total: this.cartTotal,
        formaPagamento: this.formaPagamento
      };
      
      const vendas = storage.getVendas();
      vendas.push(novaVenda);
      storage.saveVendas(vendas);
      
      alert('Venda realizada com sucesso!');
      this.cart = [];
      this.formaPagamento = '';
      this.search = '';
    }
  }
};
</script>
