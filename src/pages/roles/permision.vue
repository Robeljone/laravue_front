<script setup lang="ts">
import api from '../../router/axios';
import { ref, onMounted } from 'vue'
import DataTable from '../../components/tables/DataTable.vue';
import { defineVaDataTableColumns } from 'vuestic-ui'
// const submit = async () => {
//   await api.post('/savePermission', form)
//   init({ message: "Data Saved Success", color: 'success' })
// }
interface Permissions {
  id: number,
  name: string,
  guard_name: string,
  created_at: string
}
const columns = defineVaDataTableColumns([
  { label: 'Role Name', key: 'name', sortable: true },
  { label: 'Guard', key: 'guard_name', sortable: true },
  { label: 'Created_at', key: 'created_at', sortable: true },
  { label: 'Action', key: 'actions' },
])
const permission_data = ref<Permissions[]>([])
onMounted(async () => {
  await api.get('getPermission').then((res) => {
    permission_data.value = res.data.permission.map((da: any) => ({
      id: da.id,
      name: da.name,
      guard_name: da.guard_name,
      created_at: da.created_at,
      actions: ''
    }))
  })
})
</script>
<template>
  <h1 class="page-title">Permission</h1>
  <VaCard>
    <VaCardContent>
      <div class="flex flex-col md:flex-row gap-2 mb-2 justify-between">
        <VaButton>Add</VaButton>
      </div>
      <DataTable :columns="columns" :items="permission_data" />
    </VaCardContent>
  </VaCard>
</template>
