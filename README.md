# Sandálias App - MVP de Gestão de Vendas

Este é um MVP (Minimum Viable Product) desenvolvido para feirantes gerenciarem suas vendas de sandálias de forma rápida e eficiente.

## Tecnologias Utilizadas

- **Vue.js 3** (Options API)
- **Vite** (Build tool)
- **Vue Router** (Navegação)
- **Tailwind CSS** (Estilização com cores globais)
- **LocalStorage** (Persistência de dados local)

## Funcionalidades

- **Dashboard**: Visão geral de produtos e vendas do dia.
- **Venda Rápida**: Interface otimizada para registrar vendas em menos de 1 minuto.
- **Gestão de Produtos**: CRUD completo com código, nome, categoria e fotos.
- **Gestão de Categorias**: Organização dos produtos.
- **Relatórios**: Consulta de vendas por data e forma de pagamento (Dinheiro, Cartão, Pix).

## Como Executar Localmente

1. Certifique-se de ter o **Node.js** instalado.
2. Extraia os arquivos do projeto.
3. Abra o terminal na pasta do projeto.
4. Instale as dependências:
   ```bash
   npm install
   ```
5. Inicie o servidor de desenvolvimento:
   ```bash
   npm run dev
   ```
6. Acesse o endereço indicado no terminal (geralmente `http://localhost:5173`).

## Configurações de Cores (Tailwind)

As cores globais estão configuradas no arquivo `tailwind.config.js`:
- **Primary**: Azul (#3b82f6) - Usado para ações principais.
- **Secondary**: Verde (#10b981) - Usado para vendas e sucesso.
