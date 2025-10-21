<template>
  <select v-model="theme" class="theme-select">
    <option v-for="option in options" :key="option.value" :value="option.value">
      {{ option.label }}
    </option>
  </select>
</template>

<script lang="ts" setup>
import { computed, onMounted, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { useColors } from 'vuestic-ui'

const { applyPreset, currentPresetName } = useColors()
const { t } = useI18n()

// Initialize theme from localStorage or fallback to 'light'
const savedTheme = localStorage.getItem('app-theme') || 'light'

// Apply saved theme on app start
onMounted(() => {
  applyPreset(savedTheme)
})

// Computed theme binding
const theme = computed({
  get() {
    return currentPresetName.value
  },
  set(value) {
    applyPreset(value)
  },
})

// Watch theme changes and persist them
watch(theme, (newTheme) => {
  localStorage.setItem('app-theme', newTheme)
})

const options = [
  { label: t('buttonSelect.dark'), value: 'dark' },
  { label: t('buttonSelect.light'), value: 'light' },
]
</script>

<style scoped>
.theme-select {
  background-color: var(--background-element);
  border-color: var(--background-element);
}
</style>
