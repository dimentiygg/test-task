<script setup lang="ts">
import { ref, computed } from 'vue'
import ProductCard from '../ProductCard/ProductCard.vue'
import type { Product } from '../type'
import css from './ProductList.module.css'

const props = defineProps<{ products: Product[] }>()

const ITEM_HEIGHT = 250
const CONTAINER_HEIGHT = 750
const BUFFER = 3

const container = ref<HTMLDivElement | null>(null)
const scrollTop = ref(0)

// 1. Полная высота списка для корректного скроллбара
const totalHeight = computed(() => props.products.length * ITEM_HEIGHT)

// 2. Диапазон индексов
const startIndex = computed(() => {
  return Math.max(0, Math.floor(scrollTop.value / ITEM_HEIGHT) - BUFFER)
})

const endIndex = computed(() => {
  const visibleCount = Math.ceil(CONTAINER_HEIGHT / ITEM_HEIGHT)
  return Math.min(props.products.length, startIndex.value + visibleCount + BUFFER * 2)
})

// 3. Список видимых элементов с их позицией
const visibleItems = computed(() => {
  return props.products.slice(startIndex.value, endIndex.value).map((item, index) => ({
    data: item,
    top: (startIndex.value + index) * ITEM_HEIGHT,
  }))
})

function onScroll(e: Event) {
  const target = e.target as HTMLDivElement
  scrollTop.value = target.scrollTop
}
</script>

<template>
  <div ref="container" :class="css.listViewport" @scroll.passive="onScroll">
    <ul :class="css.listTotalArea" :style="{ height: `${totalHeight}px` }">
      <li
        v-for="item in visibleItems"
        :key="item.data.id"
        :class="css.listItem"
        :style="{
          height: `${ITEM_HEIGHT}px`,
          transform: `translateY(${item.top}px)`,
        }"
      >
        <ProductCard :product="item.data" />
      </li>
    </ul>
  </div>
</template>
