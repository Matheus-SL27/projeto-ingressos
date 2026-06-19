<script setup lang="ts">
  
  import {ref, computed} from 'vue'

  interface Evento{
    id: number;
    imagemEvento: string;
    dataEvento: string;
    tipo: string;
    estiloEvento: string;
    nomeEvento: string;
    localEvento: string;
    menorPreco: string;
  }

  const tipoEvento = ['Shows', 'Palestras', 'Workshops', 'Esportes']

  const eventos: Evento[] = [
  {
    id: 1,
    imagemEvento: '/img/gusttavolima.jfif',
    dataEvento:'27 AGO',
    tipo: 'Shows',
    estiloEvento: 'Sertanejo',
    nomeEvento: 'Gusttavo Lima - Buteco',
    localEvento: 'Estádio do Morumbi, São Paulo',
    menorPreco: '230'
  },
  {
    id: 2,
    imagemEvento: '/img/Skillet.jpg',
    dataEvento:'14 SET',
    tipo: 'Shows',
    estiloEvento: 'Festival de rock',
    nomeEvento: 'Skillet - a despedida',
    localEvento: 'Allianz Park, São Paulo',
    menorPreco: '170'
  },
  {
    id: 3,
    imagemEvento: '/img/show.png',
    dataEvento:'14 SET',
    tipo: 'Workshops',
    estiloEvento: 'Festival de rock',
    nomeEvento: 'Skillet',
    localEvento: 'Allianz Park, São Paulo',
    menorPreco: '170'
  },
  {
    id: 4,
    imagemEvento: '/img/show.png',
    dataEvento:'14 SET',
    tipo: 'Palestras',
    estiloEvento: 'Festival de rock',
    nomeEvento: 'despedida',
    localEvento: 'Allianz Park, São Paulo',
    menorPreco: '170'
  }
  
]

const categoriaSelecionada = ref('Todos')

const eventosFiltrados = computed(() => {
  if (categoriaSelecionada.value === 'Todos') {
    return eventos
  }

  return eventos.filter(ev => ev.tipo === categoriaSelecionada.value)
})


  


</script>

<template>
  <header class="relative w-full h-[85vh] md:h-screen overflow-hidden">
      
      <div class="absolute inset-0 bg-cover bg-center" style="background-image: url('/img/show.png');"></div>

      <div class="absolute inset-0 bg-gradient-to-t from-slate-950 via-purple-950/30 to-slate-950/80"></div>

      <div class="relative h-full flex flex-col items-center justify-center text-center px-4 md:px-10 max-w-7xl mx-auto z-10">
          
          <h1 class="text-4xl md:text-6xl font-black leading-tight tracking-tight mb-4 max-w-4xl text-white">
              Descubra <span class="text-fuchsia-500">Experiências</span> <span class="text-purple-300">Inesquecíveis</span>
          </h1>

          <p class="text-base md:text-lg text-slate-300 mb-10 max-w-2xl">
              De shows épicos a workshops transformadores. Garanta seu lugar nos melhores eventos do país com segurança e praticidade.
          </p>

          <div class="w-full max-w-4xl bg-slate-900/90 backdrop-blur-md border border-slate-800 rounded-2xl p-2 flex flex-col md:flex-row gap-2 md:gap-0 md:items-center shadow-2xl">
              
              <div class="flex-grow flex items-center p-3 gap-3 border-b md:border-b-0 md:border-r border-slate-800">
                  <svg class="w-5 h-5 text-slate-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
                  <input type="text" placeholder="O que você busca?" class="w-full bg-transparent text-slate-100 placeholder-slate-500 focus:outline-none text-sm">
              </div> <!--lupa-->

              <div class="flex-grow flex items-center p-3 gap-3 border-b md:border-b-0 md:border-r border-slate-800">
                  <svg class="w-5 h-5 text-slate-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                  <input type="text" placeholder="Localização" class="w-full bg-transparent text-slate-100 placeholder-slate-500 focus:outline-none text-sm">
              </div> <!--localização-->

              <div class="flex-grow flex items-center p-3 gap-3 md:mr-2">
                  <svg class="w-5 h-5 text-slate-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
                  <input type="text" placeholder="dd/mm/aaaa" class="w-full bg-transparent text-slate-100 placeholder-slate-500 focus:outline-none text-sm">
              </div> <!--Data-->

              <button class="w-full md:w-auto bg-pink-600 hover:bg-pink-700 text-white font-semibold py-3 px-6 rounded-xl flex-shrink-0 transition-all active:scale-[0.98] text-sm shadow-lg shadow-pink-600/20">
                  Buscar Ingressos
              </button>
          </div>

      </div>
  </header>

<section class="max-w-7xl mx-auto px-4 py-10">
    
    <div class="flex items-center gap-4 overflow-x-auto pb-4 md:pb-0 md:justify-center [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">

      <button 
        v-for="evento in tipoEvento" 
        :key="evento" 
        @click="categoriaSelecionada = categoriaSelecionada === evento ? 'Todos' : evento" 
        :class="[
          'flex items-center gap-3 bg-slate-900 border px-6 py-3.5 rounded-xl transition-all flex-shrink-0 group',
          categoriaSelecionada === evento 
            ? 'border-purple-500 bg-purple-950/40 text-fuchsia-400 shadow-lg shadow-purple-500/10' 
            : 'border-slate-800 hover:border-purple-500/50 hover:bg-purple-950/10 text-slate-200'
        ]"
      >
        <svg v-if="evento == 'Shows'" class="w-5 h-5 text-purple-500 group-hover:text-fuchsia-400 transition-colors pointer-events-none" :class="{ 'text-fuchsia-400': categoriaSelecionada === evento }" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3"></path>
        </svg>

        <svg v-else-if="evento == 'Palestras'" class="w-5 h-5 text-purple-500 group-hover:text-fuchsia-400 transition-colors pointer-events-none" :class="{ 'text-fuchsia-400': categoriaSelecionada === evento }" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
        </svg>

        <svg v-else-if="evento == 'Workshops'" class="w-5 h-5 text-purple-500 group-hover:text-fuchsia-400 transition-colors pointer-events-none" :class="{ 'text-fuchsia-400': categoriaSelecionada === evento }" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"></path>
        </svg>

        <svg v-else-if="evento == 'Esportes'" class="w-5 h-5 text-purple-500 group-hover:text-fuchsia-400 transition-colors pointer-events-none" :class="{ 'text-fuchsia-400': categoriaSelecionada === evento }" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5a2 2 0 10-2 2h2zm0 0h4m-4 0H8m12 1a8 8 0 11-16 0 8 8 0 0116 0z"></path>
        </svg>

        <span class="font-semibold text-sm tracking-wide pointer-events-none">{{ evento }}</span>
      </button>

    </div>
  </section>

  <section class="max-w-7xl mx-auto px-4 py-8">
    
    <div class="flex items-center justify-between mb-8">
      <h2 class="text-2xl font-bold tracking-tight text-white md:text-3xl">
        Eventos em <span class="text-fuchsia-500">Destaque</span>
      </h2>
      <a href="#" class="text-sm font-semibold text-purple-400 hover:text-purple-300 transition-colors">
        Ver todos →
      </a>
    </div>

    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"> 

      <!--evento 1-->
      <div v-for="ev in eventosFiltrados" :key="ev.id" class="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden hover:border-slate-700 hover:shadow-xl hover:shadow-purple-500/5 transition-all duration-300 hover:-translate-y-1 group cursor-pointer">
        <div class="relative aspect-video w-full overflow-hidden bg-slate-800">
          <img :src="ev.imagemEvento" alt="Rock in Eventix" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500">
          <span class="absolute top-3 left-3 bg-rose-600 text-white font-bold text-xs px-3 py-1.5 rounded-lg uppercase tracking-wider shadow-lg">
            {{ ev.dataEvento }}
          </span>
        </div>
        <div class="p-5 space-y-4">
          <div class="space-y-2">
            <span class="text-xs font-semibold text-purple-400 uppercase tracking-widest">{{ ev.estiloEvento }}</span>
            <h3 class="text-lg font-bold text-white leading-snug line-clamp-1 group-hover:text-fuchsia-400 transition-colors">
              {{ ev.nomeEvento }}
            </h3>
            <p class="text-sm text-slate-400 flex items-center gap-1.5">
              <svg class="w-4 h-4 text-slate-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path></svg>
              {{ ev.localEvento }}
            </p>
          </div>
          <div class="flex items-center justify-between pt-2 border-t border-slate-800/60">
            <div>
              <p class="text-xs text-slate-500 font-medium">A partir de</p>
              <p class="text-lg font-black text-emerald-400">R$ {{ ev.menorPreco }}</p>
            </div>
            <button class="bg-purple-600 hover:bg-purple-700 text-white font-semibold text-xs px-4 py-2.5 rounded-xl transition-all shadow-md shadow-purple-500/10">
              Garantir Ingresso
            </button>
          </div>
        </div>
      </div>
      <!--evento 2-->

      

    </div>
  </section>

  <section class="max-w-7xl mx-auto px-4 py-16 border-t border-slate-800/40">
    <h2 class="text-xl font-bold text-center text-white mb-12 tracking-tight md:text-2xl">
      Por que escolher o Eventix?
    </h2>

    <div class="grid grid-cols-1 gap-10 md:grid-cols-3 text-center">
      <div class="flex flex-col items-center space-y-3">
        <div class="w-12 h-12 rounded-xl bg-purple-950/40 border border-purple-800/40 flex items-center justify-center text-purple-400 shadow-inner">
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h.01M16 20h2a2 2 0 002-2v-2a2 2 0 00-2-2h-2v4zm-8 0H6a2 2 0 01-2-2v-2a2 2 0 012-2h2v4zm0-10V6a2 2 0 012-2h2a2 2 0 012 2v4H8z"></path></svg>
        </div>
        <h3 class="text-lg font-bold text-slate-100">Ingressos Digitais</h3>
        <p class="text-sm text-slate-400 max-w-xs leading-relaxed">
          Esqueça o papel. Acesse seus ingressos direto do celular, mesmo offline.
        </p>
      </div>

      <div class="flex flex-col items-center space-y-3">
        <div class="w-12 h-12 rounded-xl bg-purple-950/40 border border-purple-800/40 flex items-center justify-center text-purple-400 shadow-inner">
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path></svg>
        </div>
        <h3 class="text-lg font-bold text-slate-100">Pagamento Seguro</h3>
        <p class="text-sm text-slate-400 max-w-xs leading-relaxed">
          Transações criptografadas e suporte a diversas formas de pagamento.
        </p>
      </div>

      <div class="flex flex-col items-center space-y-3">
        <div class="w-12 h-12 rounded-xl bg-purple-950/40 border border-purple-800/40 flex items-center justify-center text-purple-400 shadow-inner">
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.03 6.03 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"></path></svg>
        </div>
        <h3 class="text-lg font-bold text-slate-100">Suporte 24h</h3>
        <p class="text-sm text-slate-400 max-w-xs leading-relaxed">
          Nossa equipe está sempre pronta para ajudar com qualquer imprevisto.
        </p>
      </div>
    </div>
  </section>

  

</template>