<script setup lang="ts">
defineProps(['posX', 'posY', 'rot'])

const props = defineProps({
    posX: {
        type: Number,
        default: 0
    },
    posY: {
        type: Number,
        default: 0
    },
    rot: {
        type: Number,
        default: 0
    }
})
</script>

<template>
    <div class="h-25 w-25 border-2 border-white rounded-md relative top-0 bottom-0">
    </div>
</template>
