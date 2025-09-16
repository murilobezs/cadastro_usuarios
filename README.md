# 🚀 Sistema de Cadastro de Usuários - Frontend

## 📋 Sobre o Projeto

Este é um sistema moderno de cadastro de usuários desenvolvido com React e um design futurista inspirado em temas cyberpunk. O frontend oferece uma interface elegante e interativa para gerenciar usuários com operações CRUD completas.

## 🎨 Design e Estética

### Tema Cyberpunk/Futurista
- **Paleta de cores neon**: Azul cibernético (`#00D4FF`), roxo neon (`#7C3AED`) e rosa neon (`#FF006E`)
- **Backgrounds gradientes animados**: Transições suaves entre tons escuros
- **Efeitos de partículas flutuantes**: Pontos luminosos que se movem pelo fundo
- **Glass morphism**: Elementos com transparência e blur para efeito de vidro
- **Animações fluidas**: Hover effects, floating animations e glowing borders

### Tipografia
- **Fonte**: Orbitron (Google Fonts) - Uma fonte futurista e tecnológica
- **Weights**: Variados pesos para hierarquia visual

## 🛠️ Tecnologias Utilizadas

### Core Framework
- **React 19.1.1**: Framework principal para construção da interface
- **Vite 7.1.2**: Build tool moderna e rápida para desenvolvimento

### Estilização
- **Tailwind CSS 3.4.17**: Framework CSS utility-first para estilização rápida
- **PostCSS**: Processamento de CSS
- **Autoprefixer**: Compatibilidade cross-browser
- **CSS personalizado**: Animações e efeitos especiais customizados

### Comunicação com API
- **Axios 1.12.2**: Cliente HTTP para requisições à API
- **CORS 2.8.5**: Configuração de Cross-Origin Resource Sharing

### Ícones e UI
- **Lucide React 0.544.0**: Biblioteca de ícones moderna e consistente

### Ferramentas de Desenvolvimento
- **ESLint**: Linting e padronização de código
- **TypeScript types**: Tipagem para React
- **Vite Plugin React**: Plugin oficial do React para Vite

## 🏗️ Arquitetura do Frontend

### Estrutura de Pastas
```
src/
├── pages/
│   └── Home/
│       ├── index.jsx      # Componente principal da aplicação
│       └── style.css      # Estilos específicos da Home
├── services/
│   └── api.js            # Configuração do Axios para API
├── assets/               # Recursos estáticos
├── index.css            # Estilos globais e tema cyberpunk
└── main.jsx             # Ponto de entrada da aplicação
```

### Componentes

#### 🏠 Home Component (`src/pages/Home/index.jsx`)
O componente principal que gerencia toda a aplicação:

**Estados gerenciados:**
- `usuarios`: Lista de usuários carregados da API
- `editandoUsuario`: ID do usuário em modo de edição
- `nomeEdit`, `idadeEdit`, `emailEdit`: Estados para edição inline

**Funcionalidades:**
- ✅ **Criar usuário**: Formulário com validação
- 📋 **Listar usuários**: Exibição em cards estilizados
- ✏️ **Editar usuário**: Edição inline com toggle de modo
- 🗑️ **Deletar usuário**: Remoção com confirmação visual

**Hooks utilizados:**
- `useState`: Gerenciamento de estado local
- `useEffect`: Carregamento inicial dos usuários
- `useRef`: Referências diretas aos inputs do formulário

#### 🌐 API Service (`src/services/api.js`)
Configuração centralizada do Axios:
```javascript
const api = axios.create({
    baseURL: 'http://localhost:3000'
})
```

## 🎭 Recursos Visuais Especiais

### Animações CSS Customizadas
1. **Gradient Shift**: Background animado que muda gradualmente
2. **Float**: Elementos flutuam suavemente
3. **Glow Effects**: Bordas brilhantes em hover
4. **Shimmer**: Efeito de brilho deslizante
5. **Holographic**: Overlay holográfico em cards

### Efeitos Interativos
- **Glass Effect**: Transparência com blur backdrop
- **Neon Glow**: Brilho colorido em botões e bordas
- **Hover Transformations**: Escala e mudanças de cor
- **Scan Lines**: Linhas de scanning nos cards
- **Particle System**: Sistema de partículas no background

### Responsividade
- Design totalmente responsivo usando Tailwind CSS
- Breakpoints configurados para mobile, tablet e desktop
- Flexbox para layouts adaptáveis

## 🔧 Configurações Especiais

### Tailwind Config (`tailwind.config.js`)
Configuração customizada incluindo:
- Cores do tema cyberpunk
- Animações personalizadas
- Família de fontes especial
- Efeitos de backdrop-blur

### Vite Config (`vite.config.js`)
- Plugin React configurado
- Otimizações de build
- Hot reload para desenvolvimento

### ESLint Config (`eslint.config.js`)
- Regras específicas para React
- Hooks rules para garantir boas práticas
- Configurações para React 19

## 🚀 Como Executar

1. **Instalar dependências:**
```bash
npm install
```

2. **Executar em modo desenvolvimento:**
```bash
npm run dev
```

3. **Build para produção:**
```bash
npm run build
```

4. **Preview da build:**
```bash
npm run preview
```

## 🔗 Integração com Backend

O frontend se comunica com uma API REST através do Axios:
- **Base URL**: `http://localhost:3000`
- **Endpoints utilizados**:
  - `GET /usuarios` - Listar usuários
  - `POST /usuarios` - Criar usuário
  - `PUT /usuarios/:id` - Atualizar usuário
  - `DELETE /usuarios/:id` - Deletar usuário

## 🎯 Funcionalidades Implementadas

### ✨ Experiência do Usuário
- Interface intuitiva com feedback visual
- Animações suaves para transições
- Estados de loading implícitos
- Validação de formulário
- Edição inline sem pop-ups

### 🔒 Tratamento de Erros
- Try-catch em todas as operações da API
- Console logs para debugging
- Feedback visual para operações

### 📱 Mobile First
- Design responsivo
- Touch-friendly buttons
- Optimized spacing para mobile

## 👨‍💻 Desenvolvido por

**Murilo Bezerra** - 2025

---

*Este projeto demonstra o uso de tecnologias modernas do React com um design inovador e experiência de usuário excepcional.*
