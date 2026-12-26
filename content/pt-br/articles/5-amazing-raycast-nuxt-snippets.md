---
title: 5 Snippets do Raycast para aprimorar seus projetos Nuxt (Vue)
date: 22/01/2024
description: No universo do desenvolvimento web, onde eficiência é tão valiosa
  quanto expertise, ferramentas que agilizam e simplificam o fluxo de trabalho
  são indispensáveis. Entre elas, os snippets do Raycast se destacam como um
  aliado poderoso, especialmente para quem trabalha com Nuxt e Vue. Mas o que
  são exatamente esses snippets e como podem transformar sua experiência de
  desenvolvimento?
tags:
  - Nuxt
  - Vue
  - Raycast
  - Produtividade
image: https://canvas.hrcd.fr/articles/5-raycast-snippets.jpg
readingTime: "10"
---

![preview](/articles/5-raycast-snippets.jpg)

No universo do desenvolvimento web, onde eficiência é tão valiosa quanto expertise, ferramentas que agilizam e simplificam o fluxo de trabalho são indispensáveis. Entre elas, os snippets do Raycast se destacam como um aliado poderoso, especialmente para quem trabalha com Nuxt e Vue. Mas o que são exatamente esses snippets e como podem transformar sua experiência de desenvolvimento?

## O que são snippets do Raycast?

Snippets do Raycast são pequenos trechos reutilizáveis de texto ou código que podem ser inseridos rapidamente no seu trabalho. Pense neles como atalhos para conteúdos usados com frequência — código, respostas prontas de e-mail ou até emojis. Foram criados para economizar tempo e reduzir digitação repetitiva, permitindo que desenvolvedores e escritores trabalhem com mais eficiência.

## Como usar snippets do Raycast

Usar snippets do Raycast é simples. Depois de criar ou importar um snippet no aplicativo Raycast, você pode atribuir uma palavra-chave específica a ele. Essa palavra-chave funciona como gatilho: ao digitá-la em qualquer aplicativo, o snippet se expande automaticamente no local, substituindo a palavra-chave pelo texto ou código completo.

Por exemplo, se você tem um snippet para a assinatura padrão de e-mail, pode atribuir a palavra-chave `sig1`. Digitar `sig1` em um e-mail expandirá automaticamente para o texto completo da assinatura. Esse recurso é especialmente útil na programação, em que você pode ter snippets para padrões de código ou configurações recorrentes.

![snippets-exemple](/articles/snippets-exemple.gif)

### Modelo de componente: `!comp`

O snippet `!comp` é um modelo básico, porém poderoso, para criar novos componentes Vue. Inclui um script setup com suporte a TypeScript, uma seção de template e estilos com escopo. É ideal para montar rapidamente a estrutura de novos componentes no seu projeto.

**Exemplo de uso:** use `!comp` para criar rapidamente novos componentes Vue, garantindo consistência e economizando tempo na configuração.

```vue [MyComponent.vue]
<script setup lang="ts">
import type { PropType } from "vue";

const props = defineProps({
 item: {
  type: String, 
  required: true
 }
});
</script>

<template>
  <div>
    <h1>{{ item }}</h1>
  </div>
</template>

<style scoped>

</style>
```

### Modelo de handler de API: `!api`

Lidar com requisições de API é uma tarefa comum em aplicações web modernas. O snippet `!api` oferece um modelo para criar handlers de API com `h3`, um kit de ferramentas HTTP leve. Ele agiliza a criação de rotas de API e o tratamento de requisições.

**Exemplo de uso:** implemente o snippet `!api` para criar rotas de API eficientes na sua aplicação Nuxt, especialmente ao trabalhar com operações CRUD.

```ts [~/server/api/MyHandler.ts]
import { H3Event } from "h3";

export default defineEventHandler(async (event: H3Event) => {
  const body = await readBody(event);
  // sua_logica_de_api
});
```

### Gerenciamento de estado com Pinia: `!store`

O gerenciamento de estado é essencial em aplicações de grande escala. O snippet `!store` usa o Pinia, uma biblioteca de stores para Vue, e oferece um modelo estruturado para gerenciar o estado da aplicação. Inclui definição de estado, getters e actions.

**Exemplo de uso:** utilize `!store` para configurar módulos de store na sua aplicação Nuxt/Vue, gerenciando o estado de forma mais eficiente e organizada. O `{ clipboard }` será substituído pelo conteúdo real da sua área de transferência.

```ts [~/store/{clipboard}.ts]
import { defineStore } from 'pinia';

type {clipboard}Store = { 
  count: number;
} 

export const use{clipboard}Store = defineStore('{clipboard}', {
  state: (): {clipboard}Store => ({ 
    count: 0,
  }), 
  getters: { 
    getCount(): number { 
      return this.count; 
    }
  },
  actions: { 
    increment() {
      this.count++; 
    }, 
  } 
});
```

### Modelo de função composable: `!cps`

As funções composables no Vue 3 trazem reutilização e organização ao seu código. O snippet `!cps` oferece um modelo para criá-las, ajudando a manter uma base de código limpa e modular.

**Exemplo de uso:** use `!cps` para criar funções composables reutilizáveis que podem ser compartilhadas entre componentes, aumentando a reutilização e a manutenibilidade do código.

```ts [~/composables/useComposables.ts]
export function use{clipboard}() {
  const {clipboard} = ref(null);
  
  // Lógica do composable
  
  return { {clipboard} };
}
```

### Buscando dados com a Composition API: `!fcomp`

O snippet `!fcomp` foi criado para buscar dados usando a Composition API do Vue. Ele fornece uma estrutura para fazer requisições HTTP, lidar com estados de carregamento e gerenciar erros, tudo dentro de um componente.

**Exemplo de uso:** implemente `!fcomp` quando precisar buscar dados de uma API, contando com uma estrutura robusta para requisição e gerenciamento de estado.

```vue [MyComponent.vue]
<script setup lang="ts">
const { data, pending, error, refresh } = useFetch("sua_url", { 
  immediate: false,
  watch: false,
});

function loadData() {
  await refresh();
}
</script>

<template>
  <div>
    <button @click="loadData">Carregar dados</button>
    <div v-if="pending">Carregando...</div>
    <div v-if="error">{{ error }}</div>
    <div v-if="data">{{ data }}</div>
  </div>
</template>

<style scoped>
/* estilos do componente */
</style>
```

### Por que usar esses snippets?

#### Aumente a produtividade

Os snippets do Raycast economizam tempo e esforço ao oferecer modelos de código prontos para uso, permitindo que você foque nos aspectos únicos do seu projeto.

#### Mantenha a consistência

Usar snippets padronizados garante consistência em toda a base de código, facilitando a leitura, a manutenção e o trabalho em equipe.

#### Agilize o desenvolvimento

Os snippets atendem a tarefas recorrentes de desenvolvimento, otimizando seu fluxo de trabalho e reduzindo a chance de erros ou esquecimentos.

#### Incentive o aprendizado

Para desenvolvedores iniciantes ou quem está chegando ao Nuxt e ao Vue, esses snippets oferecem exemplos de boas práticas e padrões de código eficientes.

Em resumo, incorporar esses snippets do Raycast ao seu fluxo de desenvolvimento com Nuxt e Vue pode aumentar significativamente a produtividade, manter a consistência do código e agilizar o processo. Seja criando um projeto pequeno ou uma aplicação de grande escala, esses snippets são ferramentas valiosas no arsenal do desenvolvedor moderno.
