<template>
    <div class="p-mb-3">
        <h2>{{ blog.title }}</h2>
        <p>{{ blog.content }}</p>
    </div>
</template>

<script setup lang="ts">
import { Card } from 'primevue';
const props = defineProps<{
    blog: {
        id: number;
        title: string;
        content: string;
    }
}>();

</script>