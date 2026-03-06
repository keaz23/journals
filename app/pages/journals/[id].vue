<template>
    <div v-if="journal">
        <h1>{{journal.title}}</h1>
        <div v-html="journal?.content"></div>
    </div>
    <div v-else>
        <p>Loading...</p>
    </div>
</template>

<script setup lang="ts">

const route = useRoute();
import { type Journal } from '../../types/journal';
const { data: journal, error } = await useFetch<Journal>(`/api/journals/${route.params.id}`);
</script>