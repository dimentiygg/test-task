<script setup lang="ts">
import { ref, computed } from 'vue'
import { result } from './components/prodcuts-api'
import ProductList from './components/ProductList/ProductList.vue'
import SearchBox from './components/SearchBox/SearchBox.vue'
import { Product } from './components/type'
import './index.css'

const filter = ref('')

const visibleProducts = computed(() =>
  result.filter((product: Product) =>
    product.title.toLowerCase().includes(filter.value.toLowerCase())
  )
)
</script>

<template>
  <SearchBox v-model="filter" />
  <ProductList :products="visibleProducts" />
</template>
