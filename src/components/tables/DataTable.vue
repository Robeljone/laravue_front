<script setup lang="ts">
import { defineVaDataTableColumns, VaButton } from 'vuestic-ui'
import { PropType, ref, computed, watch } from 'vue'
import debounce from 'lodash/debounce.js'
const input = ref("")
const filter = ref("")
const isDebounceInput = ref(false);
const isCustomFilteringFn = ref(false);
interface Pagination {
  page: number
  perPage: number
  total: number
}
defineProps<{
  columns: ReturnType<typeof defineVaDataTableColumns>
  items: Record<string, any>[],
  loading: { type: boolean; default: false },
  pagination: { type: PropType<Pagination>; required: true },
  onEdit: { type: Function }
  onDelete: { type: Function }
}>()
const customFilteringFn = computed(() => (isCustomFilteringFn.value ? filterExact : undefined));
function filterExact(source: any) {
  if (filter.value === '') return true
  return source?.toString?.() === filter.value;
}
function updateFilter(val: any) {
  filter.value = val;
}
const debouncedUpdateFilter = debounce((val) => {
  updateFilter(val);
}, 600);
watch(input, (newVal) => {
  if (isDebounceInput.value) {
    debouncedUpdateFilter(newVal);
  } else {
    updateFilter(newVal);
  }
});
</script>
<template>
  <VaCard>
    <VaInput v-model="input" placeholder="Filter..." class="w-full" />
    <VaDataTable :columns="columns" :items="items" :filter="filter" :filter-method="customFilteringFn" :loading="false">
      <template #cell(actions)="{ rowIndex }">
        <VaButton preset="plain" color="success" icon="edit" @click="onEdit(rowIndex)" />
        <VaButton preset="plain" color="danger" icon="delete" class="ml-3" @click="onDelete(rowIndex)" />
      </template>
    </VaDataTable>
  </VaCard>
</template>
<style lang="scss" scoped>
.va-data-table {
  ::v-deep(.va-data-table__table-tr) {
    border-bottom: 1px solid var(--va-background-border);
  }
}
</style>
