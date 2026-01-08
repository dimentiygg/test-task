<script setup lang="ts">
import css from './SearchBox.module.css'

const props = defineProps({
  modelValue: String,
})

const emit = defineEmits(['update:modelValue'])

const onInput = (e: Event) => {
  const value = (e.target as HTMLInputElement).value
  emit('update:modelValue', value)
}
</script>

<template>
  <label>
    <input
      :class="css.input"
      type="text"
      placeholder="Find product"
      :value="props.modelValue"
      @input="onInput"
    />
  </label>
</template>
