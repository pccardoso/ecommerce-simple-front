import { defineStore } from 'pinia'
import http from '../services/http'

export const useAuthStore = defineStore('auth', {
    
  state: () => ({
    user: null,
    token: localStorage.getItem('token'),
    loading: false,
  }),

  getters: {
    isAuthenticated: (state) => !!state.token,
  },

  actions: {
    async login(credentials) {
      this.loading = true

      try {
        const response = await http.post('/login', credentials)

        this.user = response.data.data
        this.token = response.data.token

        localStorage.setItem('token', this.token)
      } finally {
        this.loading = false
      }
    },

    logout() {
      this.user = null
      this.token = null
      localStorage.removeItem('token')
    },
  },
})
