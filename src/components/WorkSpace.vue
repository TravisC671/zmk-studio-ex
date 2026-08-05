<script setup lang="ts">
import { computed, ref } from 'vue';
import KeySwitch from './KeySwitch.vue';

interface Props {
    gridSize: number
}

type Position = {
    x: number,
    y: number
}

const props = defineProps<Props>()
const offset = ref<Position>({ x: 0, y: 0 });
let isMouseDown = false;

const dotPos = computed(() => props.gridSize / 2);

function handleMouseBtn(event: MouseEvent) {
    switch (event.type) {
        case 'mousedown':
            isMouseDown = true
            break;
        case 'mouseup':
            isMouseDown = false
            break;
    }
}

function handleMouseMove(event: MouseEvent) {
    if (!isMouseDown) return

    offset.value.x += event.movementX
    offset.value.y += event.movementY
}

</script>

<template>
    <div class="absolute w-dvw h-dvh overflow-hidden" @mousemove="handleMouseMove" @mousedown="handleMouseBtn"
        @mouseup="handleMouseBtn">

        <div>
            <div class="transition-transform duration-200 ease-out w-fit"
                :style="{ transform: `translate(${offset.x}px, ${offset.y}px)` }">
                <KeySwitch />
            </div>
        </div>
    </div>
</template>
