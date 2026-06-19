<script setup lang="ts">
// Lógica do layout (como abrir/fechar menu mobile ou checar se está logado)
</script>

<template>
  <div class="min-h-screen bg-slate-950 text-white flex flex-col justify-between">
    
    <header class="border-b border-slate-800 bg-slate-900/50 backdrop-blur-md sticky top-0 z-50 px-6 py-4">
      <div class="max-w-7xl mx-auto flex items-center justify-between">
        
        <div class="text-2xl font-black tracking-wider text-fuchsia-500 cursor-pointer">
          Eventix
        </div>

        <nav class="hidden md:flex space-x-8 text-sm font-medium text-slate-300">
          <a href="#" class="hover:text-fuchsia-400 transition-colors">Shows</a>
          <a href="#" class="hover:text-fuchsia-400 transition-colors">Palestras</a>
          <a href="#" class="hover:text-fuchsia-400 transition-colors">Workshops</a>
        </nav>

        <div>
          <button class="bg-purple-600 hover:bg-purple-700 text-white text-sm font-semibold px-5 py-2 rounded-lg transition-all shadow-md shadow-purple-500/10">
            Entrar
          </button>
        </div>

      </div>
    </header>

    <main class="flex-grow">
      <slot />
    </main>

    <footer class="bg-slate-950 border-t border-slate-900 pt-16 pb-8">
    <div class="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-5 gap-10 mb-12">
      
      <div class="md:col-span-2 space-y-6">
        <span class="text-xl font-black tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-fuchsia-500">
          Eventix
        </span>
        <p class="text-sm text-slate-400 max-w-sm leading-relaxed">
          Sua porta de entrada para os eventos mais exclusivos e as melhores experiências da vida.
        </p>
        <div class="space-y-2">
          <label class="text-xs font-semibold text-slate-400 uppercase tracking-wider block">Receba novidades</label>
          <div class="flex max-w-sm">
            <input type="email" placeholder="Seu e-mail" class="w-full bg-slate-900 border border-slate-800 text-slate-100 placeholder-slate-500 text-sm px-4 py-2.5 rounded-l-xl focus:outline-none focus:border-purple-500 transition-colors">
            <button class="bg-purple-600 hover:bg-purple-700 text-white px-4 rounded-r-xl transition-colors flex items-center justify-center">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
            </button>
          </div>
        </div>
      </div>

      <div class="space-y-4">
        <h4 class="text-xs font-bold text-slate-300 uppercase tracking-widest">Explore</h4>
        <ul class="space-y-2 text-sm text-slate-400">
          <li><a href="#" class="hover:text-purple-400 transition-colors">Shows</a></li>
          <li><a href="#" class="hover:text-purple-400 transition-colors">Palestras</a></li>
          <li><a href="#" class="hover:text-purple-400 transition-colors">Workshops</a></li>
        </ul>
      </div>

      <div class="space-y-4">
        <h4 class="text-xs font-bold text-slate-300 uppercase tracking-widest">Empresa</h4>
        <ul class="space-y-2 text-sm text-slate-400">
          <li><a href="#" class="hover:text-purple-400 transition-colors">Sobre</a></li>
          <li><a href="#" class="hover:text-purple-400 transition-colors">Carreiras</a></li>
          <li><a href="#" class="hover:text-purple-400 transition-colors">Ajuda</a></li>
        </ul>
      </div>

      <div class="space-y-4">
        <h4 class="text-xs font-bold text-slate-300 uppercase tracking-widest">Legal</h4>
        <ul class="space-y-2 text-sm text-slate-400">
          <li><a href="#" class="hover:text-purple-400 transition-colors">Termos de Uso</a></li>
          <li><a href="#" class="hover:text-purple-400 transition-colors">Privacidade</a></li>
        </ul>
      </div>

    </div>

    <div class="max-w-7xl mx-auto px-4 pt-8 border-t border-slate-900 text-center md:flex md:justify-between md:text-left text-xs text-slate-500">
      <p>© 2026 Eventix. Todos os direitos reservados.</p>
    </div>
  </footer>

  </div>
</template>