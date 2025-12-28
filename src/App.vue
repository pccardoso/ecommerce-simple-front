<template>
  <div class="min-h-screen flex flex-col md:flex-row">
    <!-- Sidebar / Navegação -->
    <nav class="bg-gray-800 text-white w-full md:w-64 flex-shrink-0">
      <div class="p-6">
        <h1 class="text-xl font-bold text-secondary">E-commerce Simple</h1>
        <p class="text-xs text-gray-400">Gestão de Vendas MVP</p>
      </div>
      <ul class="mt-4">
        <li>
          <router-link to="/" class="flex items-center px-6 py-3 hover:bg-gray-700 transition-colors" :class="{ 'bg-gray-700 border-l-4 border-secondary': $route.path === '/' }">
            <span class="mr-3">📊</span> Dashboard
          </router-link>
        </li>
        <li>
          <router-link to="/vendas" class="flex items-center px-6 py-3 hover:bg-gray-700 transition-colors" :class="{ 'bg-gray-700 border-l-4 border-secondary': $route.path === '/vendas' }">
            <span class="mr-3">💰</span> Vender Agora
          </router-link>
        </li>
        <li>
          <router-link to="/produtos" class="flex items-center px-6 py-3 hover:bg-gray-700 transition-colors" :class="{ 'bg-gray-700 border-l-4 border-secondary': $route.path === '/produtos' }">
            <span class="mr-3">👟</span> Produtos
          </router-link>
        </li>
        <li>
          <router-link to="/categorias" class="flex items-center px-6 py-3 hover:bg-gray-700 transition-colors" :class="{ 'bg-gray-700 border-l-4 border-secondary': $route.path === '/categorias' }">
            <span class="mr-3">📁</span> Categorias
          </router-link>
        </li>
        <li>
          <router-link to="/relatorios" class="flex items-center px-6 py-3 hover:bg-gray-700 transition-colors" :class="{ 'bg-gray-700 border-l-4 border-secondary': $route.path === '/relatorios' }">
            <span class="mr-3">📋</span> Relatórios
          </router-link>
        </li>
      </ul>
    </nav>

    <!-- Conteúdo Principal -->
    <main class="flex-1 bg-gray-100 overflow-y-auto">
      <header class="bg-white shadow-sm p-4 flex justify-between items-center md:hidden">
        <h1 class="font-bold text-gray-800">Sandálias App</h1>
        <button @click="mobileMenu = !mobileMenu" class="text-gray-600">Menu</button>
      </header>
      
      <router-view></router-view>
    </main>
  </div>
</template>

<script>
export default {
  name: 'App',
  data() {
    return {
      mobileMenu: false
    };
  }
};
</script>

<style>
/* Estilos globais adicionais se necessário */
</style>
