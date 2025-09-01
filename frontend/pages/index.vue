<template>
<main style="max-width:720px;margin:40px auto;font-family:system-ui">
<h1>DevOps Demo: Todo App</h1>
<p>Backend: <code>{{ apiUrl }}</code></p>


<form @submit.prevent="createTodo" style="display:flex;gap:8px;margin:16px 0">
<input v-model="title" placeholder="Nueva tarea" required style="flex:1;padding:8px" />
<button>Agregar</button>
</form>


<ul>
<li v-for="t in todos" :key="t._id" style="display:flex;justify-content:space-between;gap:8px;padding:8px 0;border-bottom:1px solid #eee">
<span>{{ t.title }}</span>
<button @click="remove(t._id)">Eliminar</button>
</li>
</ul>
</main>
</template>


<script setup lang="ts">
const config = useRuntimeConfig();
const apiUrl = config.public.apiUrl;


const title = ref('');
const todos = ref<any[]>([]);


async function load() {
const { data } = await useFetch(`${apiUrl}/todos`);
todos.value = data.value || [];
}


async function createTodo() {
await $fetch(`${apiUrl}/todos`, { method: 'POST', body: { title: title.value } });
title.value = '';
await load();
}


async function remove(id: string) {
await $fetch(`${apiUrl}/todos/${id}`, { method: 'DELETE' });
await load();
}


onMounted(load);
</script>