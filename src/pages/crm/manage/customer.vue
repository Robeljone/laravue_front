<script setup lang="ts">
import { onMounted, ref } from 'vue';
import api from '../../../router/axios';
import { defineVaDataTableColumns } from 'vuestic-ui'
import DataTable from '../../../components/tables/DataTable.vue';
import { useForm, useToast } from 'vuestic-ui';
const formData = useForm('myForm')
interface Customers {
  id: number,
  Name: string,
  Email: string,
  Phone: string,
  City: string,
  Specific_area: string,
  Status: number,
  created_at: string
}
const doShowEditModal = ref(false)

const columns = defineVaDataTableColumns([
  { label: 'Name', key: 'Name', sortable: true },
  { label: 'Email', key: 'Email', sortable: true },
  { label: 'Phone', key: 'Phone', sortable: true },
  { label: 'City', key: 'City', sortable: true },
  { label: 'Specific Area', key: 'Specific_area', sortable: true },
  { label: 'Status', key: 'Status', sortable: true },
  { label: 'Created_at', key: 'created_at', sortable: true },
  { label: 'Action', key: 'actions' },
])

const { init } = useToast()
const roles = ref<Customers[]>([])
const city_list = ref([])

onMounted(async () => {
  await api.get('getCustomer').then((res) => {
    roles.value = res.data.data.map((da: any) => ({
      id: da.id,
      Name: da.Name,
      Email: da.Email,
      Phone: da.Phone,
      City: da.City,
      Specific_area: da.Specific_area,
      Status: da.Status,
      created_at: da.created_at,
      actions: ''
    }))
    city_list.value = res.data.city.map((da: any) => (
      da.Name))
  })
})

function add_modal() {
  doShowEditModal.value = true
}

const save_customer = async () => {
  const respo = await api.post('saveCustomer', form.value).then((res) => {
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
  fname: '',
  city: '',
  email: '',
  spec_area: '',
  phone: '',
})
function editItem(item: number) {
  alert(item)
}
function deleteItem(item: any) {
  alert(item)
}
</script>
<template>
  <h1 class="page-title">Customer</h1>
  <VaCard>
    <VaCardContent>
      <div class="flex flex-col md:flex-row gap-2 mb-2 justify-between">
        <VaButton @click="add_modal">Add</VaButton>
      </div>
      <DataTable :columns="columns" :items="roles" :on-edit="editItem" :on-delete="deleteItem" />
    </VaCardContent>
  </VaCard>
  <VaModal v-model="doShowEditModal" size="large" mobile-fullscreen close-button hide-default-actions>
    <h3>Add Customer</h3>
    <hr>
    </hr>
    <br></br>
    <VaForm ref="myForm" submit.prevent="save_customer">
      <div class="row">
        <div class="flex flex-col md3">
          <div class="item">
            <VaInput v-model="form.fname" :rules="[(v) => !!v || 'Required']"
              class="mt-3 border-2 border-sold border-grey-900 px-2" type="text" label="Customer Name" />
            <VaSelect v-model="form.city" :rules="[(v) => !!v || 'Required']"
              class="mt-3 border-2 border-sold border-grey-900 px-2" label="Select City" placeholder="Select an option"
              :options="city_list" />
          </div>
        </div>
      </div>
      <div class="row">
        <div class="flex flex-col md3">
          <div class="item">
            <VaInput v-model="form.email" :rules="[(v) => !!v || 'Required']"
              class="mt-3 border-2 border-sold border-grey-900 px-2" type="text" label="Customer Email" />
            <VaInput v-model="form.spec_area" :rules="[(v) => !!v || 'Required']"
              class="mt-3 border-2 border-sold border-grey-900 px-2" type="text" label="Specific Area" />
          </div>
        </div>
      </div>
      <div class="row">
        <div class="flex flex-col md3">
          <div class="item">
            <VaInput v-model="form.phone" :rules="[(v) => !!v || 'Required']"
              class="mt-4 border-2 border-sold border-grey-900 px-2" type="text" label="Customer Phone" />
          </div>
        </div>
      </div>
      <VaButton size="small" class="mr-6 mb-2" @click="save_customer">
        Save
      </VaButton>
    </VaForm>
  </VaModal>
</template>
