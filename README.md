# istema de Cadastro de Usuários - Frontend

## Sobre

Este é um sistema moderno de cadastro de usuários desenvolvido com React e um design futurista inspirado em temas cyberpunk. O frontend oferece uma interface elegante e interativa para gerenciar usuários com operações CRUD completas.


## Tecnologias

### Framework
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



## Como Executar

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


## 👨‍💻 Desenvolvido por

**Murilo Bezerra** - 2025

---

*Este projeto demonstra o uso de tecnologias modernas do React com um design inovador e experiência de usuário excepcional.*
