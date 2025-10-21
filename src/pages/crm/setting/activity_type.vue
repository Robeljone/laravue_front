<script setup lang="ts">
import { onMounted, ref } from 'vue';
import api from '../../../router/axios';
import { defineVaDataTableColumns } from 'vuestic-ui'
import DataTable from '../../../components/tables/DataTable.vue';
import { useForm, useToast } from 'vuestic-ui';
const formData = useForm('myForm')
interface Type {
  id: number,
  Name: string,
  Status: number,
  created_at: string
}
const doShowEditModal = ref(false)

const columns = defineVaDataTableColumns([
  { label: 'Name', key: 'Name', sortable: true },
  { label: 'Status', key: 'Status', sortable: true },
  { label: 'Created_at', key: 'created_at', sortable: true },
  { label: 'Action', key: 'actions' },
])

const { init } = useToast()
const type_da = ref<Type[]>([])

onMounted(async () => {
  await api.get('getType').then((res) => {
    type_da.value = res.data.type.map((da: any) => ({
      id: da.id,
      Name: da.Name,
      Status: da.Status,
      created_at: da.created_at,
      actions: ''
    }))
  })
})

function add_modal() {
  doShowEditModal.value = true
}

const save_city = async () => {
  const respo = await api.post('saveType', form.value).then((res) => {
    if (res.status === 200) {
      init({ message: 'Record Saved Success', color: 'success' })
      formData.reset()
    }
    else {
      init({ message: 'Record Saved Failed', color: 'error' })
    }
  });
}
const form = ref({
  aname: '',
})
function editItem(item: number) {
  alert(item)
}
function deleteItem(item: any) {
  alert(item)
}
</script>
<template>
  <h1 class="page-title">Acivity Type</h1>
  <VaCard>
    <VaCardContent>
      <div class="flex flex-col md:flex-row gap-2 mb-2 justify-between">
        <VaButton @click="add_modal">Add</VaButton>
      </div>
      <DataTable :columns="columns" :items="type_da" :on-edit="editItem" :on-delete="deleteItem" />
    </VaCardContent>
  </VaCard>
  <VaModal v-model="doShowEditModal" size="large" mobile-fullscreen close-button hide-default-actions>
    <h3>Add Activity Type</h3>
    <hr>
    </hr>
    <br></br>
    <VaForm ref="myForm" submit.prevent="save_customer">
      <div class="row">
        <div class="flex flex-col md3">
          <div class="item">
            <VaInput v-model="form.aname" :rules="[(v) => !!v || 'Required']"
              class="mt-3 border-2 border-sold border-grey-900 px-2" type="text" label="Type Name" />
          </div>
        </div>
      </div>
      <VaButton size="small" class="mr-6 mb-2" @click="save_city">
        Save
      </VaButton>
    </VaForm>
  </VaModal>
</template>
