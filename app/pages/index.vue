<template>
    <h1>Welcome to Journals</h1>
    <section>
        <Carousel 
            :value="data" 
            :numVisible="numShow" 
            :numScroll="1" 
            class="w-3/5 mx-auto" 
            circular 
            :showNavigators="data && data?.length > numShow"
        >
            <template #header>
                <h2 class="text-left">Featured Journals</h2>
            </template>
            <template #item="journal">
                <div class="border border-surface-200 dark:border-surface-700 rounded m-2 p-4 full-carousel-item">
                    <NuxtLink :to="`/journals/${journal.data.id}`">
                        <div class="mb-4">
                            <div class="relative mx-auto text-center">
                                <img src="https://placehold.co/200" class="w-full rounded" />
                            </div>
                        </div>
                        <h3>{{ journal.data.title }}</h3>
                        <div class="flex justify-between items-center">
                            <div v-html="journal.data.content" ></div>
                        </div>
                    </NuxtLink>
                    
                </div>
            </template>
        </Carousel>
    </section>
</template> 

<script setup lang="ts">
import { type Journal } from '../../types/journal';
import { Carousel } from 'primevue';

// Housekeeping
const numShow = ref<number>(2)

const { data, error } = await useFetch<Journal[]>('/api/journals');

watch(data, (newData : Journal[] | undefined) => {
    newData?.forEach((journal : Journal) => {
        console.log(journal)
    });
}, { deep: true, immediate: true });
</script>