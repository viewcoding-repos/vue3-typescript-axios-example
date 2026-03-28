<script setup lang="ts">
import {onMounted, ref} from "vue";
import type {TodoType} from "@/types/todo.type.ts";
import {todoApi} from "@/api/todo.api.ts";

const todos = ref<TodoType[]>()
const loading = ref<boolean>(false);

onMounted(async() => {
  loading.value = true;
  todos.value = await todoApi()
  loading.value = false
})
</script>

<template>
  <div v-if="loading" class="min-h-screen min-w-screen flex items-center justify-center">
    <p class="text-green-400 text-5xl font-bold font-sans">Loading...</p>
  </div>

  <div v-for="todo in todos" :key="todo.id" class="flex flex-col items-center gap-5">
    <div class="flex flex-row items-center justify-around gap-10">
      <p class="text-xl font-semibold text-pink-300">{{todo.userId}}</p>
      <p class="text-lg font-semibold text-green-400">{{todo.title}}</p>
    </div>
  </div>
</template>

<style scoped>

</style>
