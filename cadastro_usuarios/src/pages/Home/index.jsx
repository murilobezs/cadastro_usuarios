import { useEffect, useState } from 'react'
import { Trash2, UserPlus, Sparkles } from 'lucide-react'
import './style.css'
import api from '../../services/api'

function Home() {
  const [usuarios, setUsuarios] = useState([])

  useEffect(() => {
    async function getUsusarios() {
      const usuariosDaApi = await api.get('/usuarios')
      setUsuarios(usuariosDaApi.data)
      console.log(usuariosDaApi.data)
    }
    
    getUsusarios()
  },[])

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
                  name='nome' 
                  type='text' 
                  placeholder="Nome completo"
                  className="w-full h-12 px-4 bg-white/10 border border-white/20 rounded-2xl text-white placeholder-gray-400 font-cyber focus:outline-none focus:border-neon-blue focus:bg-white/15 focus:neon-glow-blue transition-all duration-300 backdrop-blur-sm"
                />
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-neon-blue/20 via-transparent to-neon-purple/20 opacity-0 hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
              </div>
              
              <div className="relative cyber-number-input">
                <input 
                  name='idade' 
                  type='number' 
                  placeholder="Idade"
                  className="w-full h-12 px-4 pr-12 bg-white/10 border border-white/20 rounded-2xl text-white placeholder-gray-400 font-cyber focus:outline-none focus:border-neon-purple focus:bg-white/15 focus:neon-glow-purple transition-all duration-300 backdrop-blur-sm"
                />
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-neon-purple/20 via-transparent to-neon-pink/20 opacity-0 hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
              </div>
              
              <div className="relative">
                <input 
                  name='email' 
                  type='email' 
                  placeholder="Email quantum"
                  className="w-full h-12 px-4 bg-white/10 border border-white/20 rounded-2xl text-white placeholder-gray-400 font-cyber focus:outline-none focus:border-neon-pink focus:bg-white/15 transition-all duration-300 backdrop-blur-sm"
                />
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-neon-pink/20 via-transparent to-neon-blue/20 opacity-0 hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
              </div>
              
              <button 
                type='button'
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
                <div className="space-y-2">
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 bg-neon-blue rounded-full animate-pulse"></div>
                    <p className="text-white font-cyber font-semibold text-lg">
                      ID: <span className="text-neon-blue">{usuario.id}</span>
                    </p>
                  </div>
                  <p className="text-gray-300 font-cyber">
                    <span className="text-neon-purple">NOME:</span> {usuario.nome}
                  </p>
                  <p className="text-gray-300 font-cyber">
                    <span className="text-neon-blue">IDADE:</span> {usuario.idade} anos
                  </p>
                  <p className="text-gray-300 font-cyber">
                    <span className="text-neon-pink">QUANTUM-MAIL:</span> {usuario.email}
                  </p>
                </div>

                <button className="p-3 bg-red-500/20 hover:bg-red-500/40 border border-red-500/30 rounded-xl text-red-400 hover:text-red-300 transition-all duration-300 hover:neon-glow-red group">
                  <Trash2 className="w-5 h-5 group-hover:scale-110 transition-transform duration-200" />
                </button>
              </div>
              
              {/* Holographic scanning line */}
              <div className="absolute inset-0 overflow-hidden rounded-3xl">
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