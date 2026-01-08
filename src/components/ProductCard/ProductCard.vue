<script setup lang="ts">
import type { Product } from '../type'
import css from './ProductCard.module.css'

const props = defineProps<{
  product: Product
}>()
</script>

<template>
  <div :class="css.productCardContainer">
    <img :class="css.productCardImage" :src="props.product.thumbnail" :alt="props.product.title" />

    <div :class="css.productCard">
      <h2 :class="css.productCardTitle">{{ props.product.title }}</h2>
      <p :class="css.productCardDescription">{{ props.product.description }}</p>

      <div :class="css.productCardMeta">
        <span :class="css.productCardDiscountPercentage">
          Discount {{ props.product.discountPercentage }} %
        </span>
        <span :class="css.productCardBrand">{{ props.product.brand }}</span>
      </div>

      <div :class="css.productCardFooter">
        <span :class="css.productCardPrice">$ {{ props.product.price }}</span>
        <span :class="css.productCardRating">⭐️ {{ props.product.rating }}</span>
        <span :class="css.productCardCategory">{{ props.product.category }}</span>
      </div>
    </div>
  </div>
</template>
