<script setup lang="ts">
import { reactive, onMounted, ref } from 'vue';
import { useForm, useToast } from 'vuestic-ui'
import api from '../../router/axios';
import { defineVaDataTableColumns } from 'vuestic-ui'
import DataTable from '../../components/tables/DataTable.vue';
const { init } = useToast()
interface Roles
{
  id: number,
  name: string,
  guard_name: string,
  created_at: string
}
const columns = defineVaDataTableColumns([
  { label: 'Role Name', key: 'name', sortable: true },
  { label: 'Guard', key: 'guard_name', sortable: true },
  { label: 'Created_at', key: 'created_at', sortable: true },
  { label: 'Action', key: 'actions'},
])
const roles = ref<Roles[]>([])
onMounted(async () => {
  await api.get('getRole').then((res) => {
    roles.value = res.data.roles.map((da: any) => ({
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
  <h1 class="page-title">Roles</h1>
  <VaCard>
    <VaCardContent>
      <div class="flex flex-col md:flex-row gap-2 mb-2 justify-between">
        <VaButton>Add</VaButton>
      </div>
      <DataTable :columns="columns" :items="roles" />
    </VaCardContent>
  </VaCard>
</template>
