<script setup lang="ts">
import { ref } from 'vue';
import WorkSpace from '../components/WorkSpace.vue';

const items = ref([{ label: 'layouts' }])
</script>

<template>
    <WorkSpace :gridSize="40" />
    <div class="card h-10">
        <Menubar :model="items"
            class="bg-surface-0 w-full dark:bg-surface-900 border border-surface-200 dark:border-surface-700 rounded-lg p-4" />
    </div>
</template>
