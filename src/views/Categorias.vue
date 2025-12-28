<template>
  <div class="p-6">
    <div class="flex justify-between items-center mb-6">
      <h1 class="text-2xl font-bold text-gray-800">Gerenciar Categorias</h1>
      <button @click="showModal = true; editingId = null; form = { titulo: '', descricao: '' }" class="btn-primary">
        + Nova Categoria
      </button>
    </div>

    <!-- Tabela de Categorias -->
    <div class="bg-white rounded-lg shadow overflow-hidden">
      <table class="min-w-full divide-y divide-gray-200">
        <thead class="bg-gray-50">
          <tr>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Título</th>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Descrição</th>
            <th class="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Ações</th>
          </tr>
        </thead>
        <tbody class="bg-white divide-y divide-gray-200">
          <tr v-for="cat in categorias" :key="cat.id">
            <td class="px-6 py-4 whitespace-nowrap font-medium">{{ cat.title }}</td>
            <td class="px-6 py-4">{{ cat.description }}</td>
            <td class="px-6 py-4 text-right space-x-2">
              <button @click="editCategoria(cat)" class="text-primary hover:text-primary-dark">Editar</button>
              <button @click="deleteCategoria(cat.id)" class="text-red-600 hover:text-red-800">Excluir</button>
            </td>
          </tr>
          <tr v-if="categorias.length === 0">
            <td colspan="3" class="px-6 py-10 text-center text-gray-500">Nenhuma categoria cadastrada.</td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Modal de Cadastro/Edição -->
    <div v-if="showModal" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div class="bg-white rounded-lg p-6 w-full max-w-md">
        <h2 class="text-xl font-bold mb-4">{{ editingId ? 'Editar' : 'Nova' }} Categoria</h2>
        <form @submit.prevent="saveCategoria">
          <div class="mb-4">
            <label class="block text-sm font-medium mb-1">Título</label>
            <input v-model="dataProductCategory.title" type="text" class="input-field" required placeholder="Ex: Rasteirinhas">
          </div>
          <div class="mb-6">
            <label class="block text-sm font-medium mb-1">Descrição</label>
            <textarea v-model="dataProductCategory.description" class="input-field" rows="3" placeholder="Descrição opcional"></textarea>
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
  name: 'CategoriasPage',
  data() {
    return {
      categorias: [],
      showModal: false,
      editingId: null,
      form: {
        titulo: '',
        descricao: ''
      },
      dataProductCategory: {
        title: '',
        description: ''
      }
    };
  },
  mounted() {
    this.loadCategorias();
  },
  methods: {
    async loadCategorias() {

      const response = await this.$http.get('/product-category');
      console.log(response);

      this.categorias = response?.data?.data ??  [];
    },
    async saveCategoria() {
      
      try{

        const response = await this.$http.post('/product-category', this.dataProductCategory);

        if(response.data.status === 200){
          alert(`Produto registrado com sucesso!`);
        }

      }catch(error){
        alert(`Erro na requisição: ${error}`);
      } finally {
        await this.loadCategorias();
        this.showModal = false;
        this.dataProductCategory.title = '';
        this.dataProductCategory.description = '';
      }

      
    },
    editCategoria(cat) {
      this.editingId = cat.id;
      this.form = { ...cat };
      this.showModal = true;
    },
    async deleteCategoria(id) {
      if (confirm('Deseja realmente excluir esta categoria?')) {
      
        try{
          const response = await this.$http.delete(`/product-category/${id}`);
          if(response.data.status === 200){
            alert(response.data.message);
          }
        }catch(error){
          alert(`Erro ao excluir categoria: ${error}`);
        } finally {
          await this.loadCategorias();
        }

      }
    }
  }
};
</script>
