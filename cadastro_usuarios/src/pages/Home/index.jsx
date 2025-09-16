import { useEffect, useState, useRef } from 'react'
import { Trash2, UserPlus, Sparkles, Edit3 } from 'lucide-react'
import './style.css'
import api from '../../services/api'

function Home() {
  const [usuarios, setUsuarios] = useState([])
  const inputNome = useRef()
  const inputIdade = useRef()
  const inputEmail = useRef()
  const [editandoUsuario, setEditandoUsuario] = useState(null)
  const [nomeEdit, setNomeEdit] = useState('')
  const [idadeEdit, setIdadeEdit] = useState('')
  const [emailEdit, setEmailEdit] = useState('')

  useEffect(() => {
    async function getUsusarios() {
      try {
        const usuariosDaApi = await api.get('/usuarios')
        setUsuarios(usuariosDaApi.data)
        console.log('Usuários carregados no useEffect:', usuariosDaApi.data)
      } catch (error) {
        console.error('Erro ao carregar usuários:', error)
      }
    }
    
    getUsusarios()
  },[])

  async function criarUsuario() {
    const nome = inputNome.current.value
    const idade = inputIdade.current.value
    const email = inputEmail.current.value

    try {
      await api.post('/usuarios', {
        nome,
        idade: parseInt(idade),
        email
      })
      
      // Limpar formulário
      inputNome.current.value = ''
      inputIdade.current.value = ''
      inputEmail.current.value = ''
      
      // Recarregar lista
      const usuariosDaApi = await api.get('/usuarios')
      setUsuarios(usuariosDaApi.data)
      console.log('Usuários carregados:', usuariosDaApi.data)
    } catch (error) {
      console.error('Erro ao criar:', error)
    }
  }

  async function deletarUsuario(id) {
    console.log('Deletando usuário com ID:', id)
    try {
      await api.delete(`/usuarios/${id}`)
      
      // Recarregar lista
      const usuariosDaApi = await api.get('/usuarios')
      setUsuarios(usuariosDaApi.data)
      console.log('Usuário deletado com sucesso')
    } catch (error) {
      console.error('Erro ao deletar:', error)
    }
  }

  function iniciarEdicao(usuario) {
    console.log('Iniciando edição do usuário:', usuario)
    setEditandoUsuario(usuario.id)
    setNomeEdit(usuario.nome)
    setIdadeEdit(usuario.idade.toString())
    setEmailEdit(usuario.email)
  }

  function cancelarEdicao() {
    setEditandoUsuario(null)
    setNomeEdit('')
    setIdadeEdit('')
    setEmailEdit('')
  }

  async function salvarEdicao(id) {
    try {
      await api.put(`/usuarios/${id}`, {
        nome: nomeEdit,
        idade: parseInt(idadeEdit),
        email: emailEdit
      })
      
      // Limpar estados de edição
      setEditandoUsuario(null)
      setNomeEdit('')
      setIdadeEdit('')
      setEmailEdit('')
      
      // Recarregar lista
      const usuariosDaApi = await api.get('/usuarios')
      setUsuarios(usuariosDaApi.data)
    } catch (error) {
      console.error('Erro ao editar:', error)
    }
  }

  return (
    <div className='relative min-h-screen w-full overflow-hidden cyber-grid'>
      {/* Background overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-cyber-dark/90 via-cyber-gray/80 to-cyber-dark/90 z-0"></div>
      
      {/* Main container */}
      <div className='relative z-10 flex items-center justify-center flex-col pt-20 pb-12 px-4 w-full'>
        
        {/* Header with floating animation */}
        <div className="mb-12 text-center animate-float">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Sparkles className="w-8 h-8 text-neon-blue animate-pulse" />
            <h1 className='text-4xl md:text-5xl font-cyber font-bold bg-gradient-to-r from-neon-blue via-neon-purple to-neon-pink bg-clip-text text-transparent'>
              Bem-vindo!
            </h1>
            <Sparkles className="w-8 h-8 text-neon-pink animate-pulse" />
          </div>
          <p className="text-gray-400 text-lg font-cyber tracking-wider">Sistema de cadastro usuários</p>
        </div>

        {/* Form with glass morphism */}
        <form className="glass-effect p-8 mb-12 w-full max-w-md mx-auto relative overflow-hidden group hover:neon-glow-blue transition-all duration-300 animate-float">
          {/* Holographic overlay */}
          <div className="absolute inset-0 holographic opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          
          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-8">
              <UserPlus className="w-6 h-6 text-neon-blue" />
              <h2 className='text-2xl font-cyber font-semibold text-white'>Novo Usuário</h2>
            </div>
            
            <div className="space-y-6">
              <div className="relative">
                <input 
                  ref={inputNome}
                  name='nome' 
                  type='text' 
                  placeholder="Nome completo"
                  className="w-full h-12 px-4 bg-white/10 border border-white/20 rounded-2xl text-white placeholder-gray-400 font-cyber focus:outline-none focus:border-neon-blue focus:bg-white/15 focus:neon-glow-blue transition-all duration-300 backdrop-blur-sm"
                />
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-neon-blue/20 via-transparent to-neon-purple/20 opacity-0 hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
              </div>
              
              <div className="relative cyber-number-input">
                <input 
                  ref={inputIdade}
                  name='idade' 
                  type='number' 
                  placeholder="Idade"
                  className="w-full h-12 px-4 pr-12 bg-white/10 border border-white/20 rounded-2xl text-white placeholder-gray-400 font-cyber focus:outline-none focus:border-neon-purple focus:bg-white/15 focus:neon-glow-purple transition-all duration-300 backdrop-blur-sm"
                />
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-neon-purple/20 via-transparent to-neon-pink/20 opacity-0 hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
              </div>
              
              <div className="relative">
                <input 
                  ref={inputEmail}
                  name='email' 
                  type='email' 
                  placeholder="Seu email"
                  className="w-full h-12 px-4 bg-white/10 border border-white/20 rounded-2xl text-white placeholder-gray-400 font-cyber focus:outline-none focus:border-neon-pink focus:bg-white/15 transition-all duration-300 backdrop-blur-sm"
                />
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-neon-pink/20 via-transparent to-neon-blue/20 opacity-0 hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
              </div>
              
              <button 
                type='button'
                onClick={criarUsuario}
                className="w-full h-12 bg-gradient-to-r from-neon-blue to-neon-purple rounded-2xl text-white font-cyber font-semibold text-lg hover:from-neon-purple hover:to-neon-pink transform hover:scale-105 transition-all duration-300 neon-glow-blue hover:neon-glow-purple shadow-lg relative overflow-hidden group"
              >
                <span className="relative z-10 flex items-center justify-center gap-2">
                  <UserPlus className="w-5 h-5" />
                  REALIZAR CADASTRO
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent transform translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
              </button>
            </div>
          </div>
        </form>

        {/* Users list */}
        <div className="w-full max-w-4xl mx-auto space-y-4">
          {usuarios.map((usuario, index) => (
            <div 
              key={usuario.id} 
              className="glass-card p-6 mx-4 hover:neon-glow-blue transition-all duration-300 group animate-float"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex justify-between items-center">
                <div className="space-y-2 flex-1">
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 bg-neon-blue rounded-full animate-pulse"></div>
                    <p className="text-white font-cyber font-semibold text-lg">
                      ID: <span className="text-neon-blue">{usuario.id}</span>
                    </p>
                  </div>
                  
                  {editandoUsuario === usuario.id ? (
                    // Modo edição
                    <div className="space-y-3">
                      <div>
                        <label className="text-neon-purple font-cyber text-sm">NOME:</label>
                        <input 
                          type="text"
                          value={nomeEdit}
                          onChange={(e) => setNomeEdit(e.target.value)}
                          className="w-full mt-1 px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white font-cyber focus:outline-none focus:border-neon-blue"
                        />
                      </div>
                      <div>
                        <label className="text-neon-blue font-cyber text-sm">IDADE:</label>
                        <input 
                          type="number"
                          value={idadeEdit}
                          onChange={(e) => setIdadeEdit(e.target.value)}
                          className="w-full mt-1 px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white font-cyber focus:outline-none focus:border-neon-purple"
                        />
                      </div>
                      <div>
                        <label className="text-neon-pink font-cyber text-sm">EMAIL:</label>
                        <input 
                          type="email"
                          value={emailEdit}
                          onChange={(e) => setEmailEdit(e.target.value)}
                          className="w-full mt-1 px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white font-cyber focus:outline-none focus:border-neon-pink"
                        />
                      </div>
                    </div>
                  ) : (
                    // Modo visualização
                    <>
                      <p className="text-gray-300 font-cyber">
                        <span className="text-neon-purple">NOME:</span> {usuario.nome}
                      </p>
                      <p className="text-gray-300 font-cyber">
                        <span className="text-neon-blue">IDADE:</span> {usuario.idade} anos
                      </p>
                      <p className="text-gray-300 font-cyber">
                        <span className="text-neon-pink">EMAIL:</span> {usuario.email}
                      </p>
                    </>
                  )}
                </div>

                <div className="flex gap-2 ml-4 relative z-20">
                  {editandoUsuario === usuario.id ? (
                    // Botões de salvar e cancelar
                    <>
                      <button 
                        onClick={() => salvarEdicao(usuario.id)}
                        className="p-3 bg-green-500/20 hover:bg-green-500/40 border border-green-500/30 rounded-xl text-green-400 hover:text-green-300 transition-all duration-300 hover:neon-glow-green group relative z-30"
                      >
                        <Edit3 className="w-5 h-5 group-hover:scale-110 transition-transform duration-200" />
                      </button>
                      <button 
                        onClick={cancelarEdicao}
                        className="p-3 bg-gray-500/20 hover:bg-gray-500/40 border border-gray-500/30 rounded-xl text-gray-400 hover:text-gray-300 transition-all duration-300 group relative z-30"
                      >
                        ✕
                      </button>
                    </>
                  ) : (
                    // Botões de editar e deletar
                    <>
                      <button 
                        onClick={() => iniciarEdicao(usuario)}
                        className="p-3 bg-blue-500/20 hover:bg-blue-500/40 border border-blue-500/30 rounded-xl text-blue-400 hover:text-blue-300 transition-all duration-300 hover:neon-glow-blue group relative z-30"
                      >
                        <Edit3 className="w-5 h-5 group-hover:scale-110 transition-transform duration-200" />
                      </button>
                      <button 
                        onClick={() => deletarUsuario(usuario.id)}
                        className="p-3 bg-red-500/20 hover:bg-red-500/40 border border-red-500/30 rounded-xl text-red-400 hover:text-red-300 transition-all duration-300 hover:neon-glow-red group relative z-30"
                      >
                        <Trash2 className="w-5 h-5 group-hover:scale-110 transition-transform duration-200" />
                      </button>
                    </>
                  )}
                </div>
              </div>
              
              {/* Holographic scanning line */}
              <div className="absolute inset-0 overflow-hidden rounded-3xl pointer-events-none z-10">
                <div className="absolute -top-2 left-0 w-full h-1 bg-gradient-to-r from-transparent via-neon-blue to-transparent transform translate-y-0 group-hover:translate-y-full transition-transform duration-2000 opacity-30"></div>
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="mt-12 text-center">
          <p className="text-gray-500 font-cyber text-sm tracking-wider">
            Feito por Murilo Bezerra - 2025
          </p>
        </div>
      </div>
    </div>
  )
}

export default Home