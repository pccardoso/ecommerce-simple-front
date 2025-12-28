<template>
  <div class="p-6">
    <div class="flex justify-between items-center mb-6">
      <h1 class="text-2xl font-bold text-gray-800">Gerenciar Produtos</h1>
      <button @click="openCreateModal" class="btn-primary">
        + Novo Produto
      </button>
    </div>

    <!-- Tabela de Produtos -->
    <div class="bg-white rounded-lg shadow overflow-hidden">
      <table class="min-w-full divide-y divide-gray-200">
        <thead class="bg-gray-50">
          <tr>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Código</th>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Nome</th>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Categoria</th>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Preço</th>
            <th class="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Ações</th>
          </tr>
        </thead>
        <tbody class="bg-white divide-y divide-gray-200">
          <tr v-for="prod in produtos" :key="prod.id">
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{{ prod.codigo }}</td>
            <td class="px-6 py-4 whitespace-nowrap font-medium">{{ prod.nome }}</td>
            <td class="px-6 py-4 whitespace-nowrap text-sm">{{ getCategoriaNome(prod.categoriaId) }}</td>
            <td class="px-6 py-4 whitespace-nowrap text-sm">R$ {{ prod.preco.toFixed(2) }}</td>
            <td class="px-6 py-4 text-right space-x-2">
              <button @click="editProduto(prod)" class="text-primary hover:text-primary-dark">Editar</button>
              <button @click="deleteProduto(prod.id)" class="text-red-600 hover:text-red-800">Excluir</button>
            </td>
          </tr>
          <tr v-if="produtos.length === 0">
            <td colspan="5" class="px-6 py-10 text-center text-gray-500">Nenhum produto cadastrado.</td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Modal de Cadastro/Edição -->
    <div v-if="showModal" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div class="bg-white rounded-lg p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <h2 class="text-xl font-bold mb-4">{{ editingId ? 'Editar' : 'Novo' }} Produto</h2>
        <form @submit.prevent="saveProduto">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div>
              <label class="block text-sm font-medium mb-1">Código</label>
              <input v-model="form.codigo" type="text" class="input-field" required placeholder="Ex: S001">
            </div>
            <div>
              <label class="block text-sm font-medium mb-1">Nome</label>
              <input v-model="form.nome" type="text" class="input-field" required placeholder="Ex: Sandália Havaiana">
            </div>
            <div>
              <label class="block text-sm font-medium mb-1">Categoria</label>
              <select v-model="form.categoriaId" class="input-field" required>
                <option value="">Selecione uma categoria</option>
                <option v-for="cat in categorias" :key="cat.id" :value="cat.id">{{ cat.titulo }}</option>
              </select>
            </div>
            <div>
              <label class="block text-sm font-medium mb-1">Preço (R$)</label>
              <input v-model.number="form.preco" type="number" step="0.01" class="input-field" required>
            </div>
          </div>
          <div class="mb-4">
            <label class="block text-sm font-medium mb-1">Descrição</label>
            <textarea v-model="form.descricao" class="input-field" rows="2"></textarea>
          </div>
          <div class="mb-6">
            <label class="block text-sm font-medium mb-1">Fotos (URLs separadas por vírgula)</label>
            <textarea v-model="form.fotos" class="input-field" rows="2" placeholder="https://link-da-foto.com, ..."></textarea>
          </div>
          <div class="flex justify-end space-x-3">
            <button type="button" @click="showModal = false" class="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded">Cancelar</button>
            <button type="submit" class="btn-primary">Salvar</button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script>
import { storage } from '../store/storage';

export default {
  name: 'ProdutosPage',
  data() {
    return {
      produtos: [],
      categorias: [],
      showModal: false,
      editingId: null,
      form: {
        codigo: '',
        nome: '',
        descricao: '',
        categoriaId: '',
        preco: 0,
        fotos: ''
      }
    };
  },
  mounted() {
    this.loadData();
  },
  methods: {
    loadData() {
      this.produtos = storage.getProdutos();
      this.categorias = storage.getCategorias();
    },
    getCategoriaNome(id) {
      const cat = this.categorias.find(c => c.id === id);
      return cat ? cat.titulo : 'Sem categoria';
    },
    openCreateModal() {
      this.editingId = null;
      this.form = { codigo: '', nome: '', descricao: '', categoriaId: '', preco: 0, fotos: '' };
      this.showModal = true;
    },
    saveProduto() {
      let prods = [...this.produtos];
      if (this.editingId) {
        const index = prods.findIndex(p => p.id === this.editingId);
        prods[index] = { ...this.form, id: this.editingId };
      } else {
        prods.push({ ...this.form, id: Date.now() });
      }
      storage.saveProdutos(prods);
      this.loadData();
      this.showModal = false;
    },
    editProduto(prod) {
      this.editingId = prod.id;
      this.form = { ...prod };
      this.showModal = true;
    },
    deleteProduto(id) {
      if (confirm('Deseja realmente excluir este produto?')) {
        const prods = this.produtos.filter(p => p.id !== id);
        storage.saveProdutos(prods);
        this.loadData();
      }
    }
  }
};
</script>
