<script setup lang="ts">
import { onMounted, ref } from 'vue';
import api from '../../../router/axios';
import { defineVaDataTableColumns } from 'vuestic-ui'
import DataTable from '../../../components/tables/DataTable.vue';
import { useForm, useToast } from 'vuestic-ui';
const formData = useForm('myForm')
interface Product {
  id: number,
  Name: string,
  Description: string,
  Price: number,
  Status: number,
  created_at: string
}
const doShowEditModal = ref(false)

const columns = defineVaDataTableColumns([
  { label: 'Name', key: 'Name', sortable: true },
  { label: 'Description', key: 'Description', sortable: true },
  { label: 'Price', key: 'Price', sortable: true },
  { label: 'Status', key: 'Status', sortable: true },
  { label: 'Created_at', key: 'created_at', sortable: true },
  { label: 'Action', key: 'actions' },
])

const { init } = useToast()
const product_da = ref<Product[]>([])

onMounted(async () => {
  await api.get('getProduct').then((res) => {
    product_da.value = res.data.product.map((da: any) => ({
      id: da.id,
      Name: da.Name,
      Description: da.Description,
      Price: da.Price,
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
  const respo = await api.post('saveProduct', form.value).then((res) => {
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
  pname: '',
  desc: '',
  price: ''
})
function editItem(item: number) {
  alert(item)
}
function deleteItem(item: any) {
  alert(item)
}
</script>
<template>
  <h1 class="page-title">Products</h1>
  <VaCard>
    <VaCardContent>
      <div class="flex flex-col md:flex-row gap-2 mb-2 justify-between">
        <VaButton @click="add_modal">Add</VaButton>
      </div>
      <DataTable :columns="columns" :items="product_da" :on-edit="editItem" :on-delete="deleteItem" />
    </VaCardContent>
  </VaCard>
  <VaModal v-model="doShowEditModal" size="large" mobile-fullscreen close-button hide-default-actions>
    <h3>Add Product</h3>
    <hr>
    </hr>
    <br></br>
    <VaForm ref="myForm" submit.prevent="save_customer">
      <div class="row">
        <div class="flex flex-col md3">
          <div class="item">
            <VaInput v-model="form.pname" :rules="[(v) => !!v || 'Required']"
              class="mt-3 border-2 border-sold border-grey-900 px-2" type="text" label="Product Name" />
            <VaInput v-model="form.desc" :rules="[(v) => !!v || 'Required']"
              class="mt-3 border-2 border-sold border-grey-900 px-2" type="text" label="Description" />
            <VaInput v-model="form.price" :rules="[(v) => !!v || 'Required']"
              class="mt-3 border-2 border-sold border-grey-900 px-2" type="number" label="Price" />
          </div>
        </div>
      </div>
      <VaButton size="small" class="mr-6 mb-2" @click="save_city">
        Save
      </VaButton>
    </VaForm>
  </VaModal>
</template>
