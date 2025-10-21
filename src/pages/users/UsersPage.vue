<script setup lang="ts">
import { ref, watchEffect, onMounted } from 'vue'
import EditUserForm from './widgets/EditUserForm.vue'
import { User } from './types'
import { useUsers } from './composables/useUsers'
import { useModal, useToast, VaButton } from 'vuestic-ui'
import { defineVaDataTableColumns } from 'vuestic-ui'
import DataTable from '../../components/tables/DataTable.vue'
import api from '../../router/axios'
const doShowEditUserModal = ref(false)
const { error, ...usersApi } = useUsers()

const userToEdit = ref<User | null>(null)

const showAddUserModal = () => {
  userToEdit.value = null
  doShowEditUserModal.value = true
}

const { init: notify } = useToast()

watchEffect(() => {
  if (error.value) {
    notify({
      message: error.value.message,
      color: 'danger',
    })
  }
})

const onUserSaved = async (user: User) => {
  if (user.avatar.startsWith('blob:')) {
    const blob = await fetch(user.avatar).then((r) => r.blob())
    const { publicUrl } = await usersApi.uploadAvatar(blob)
    user.avatar = publicUrl
  }

  if (userToEdit.value) {
    await usersApi.update(user)
    if (!error.value) {
      notify({
        message: `${user.fullname} has been updated`,
        color: 'success',
      })
    }
  } else {
    await usersApi.add(user)

    if (!error.value) {
      notify({
        message: `${user.fullname} has been created`,
        color: 'success',
      })
    }
  }
}

const onUserDelete = async (user: User) => {
  await usersApi.remove(user)
  notify({
    message: `${user.fullname} has been deleted`,
    color: 'success',
  })
}

const editFormRef = ref()

const { confirm } = useModal()

const beforeEditFormModalClose = async (hide: () => unknown) => {
  if (editFormRef.value.isFormHasUnsavedChanges) {
    const agreed = await confirm({
      maxWidth: '380px',
      message: 'Form has unsaved changes. Are you sure you want to close it?',
      size: 'small',
    })
    if (agreed) {
      hide()
    }
  } else {
    hide()
  }
}
interface UserModel {
  id: number,
  name: string,
  email: string,
  status: number | string,
  created_at: Date,
  updated_at: any
}
const items = ref<UserModel[]>([])
const columns = defineVaDataTableColumns([
  { label: 'ID', key: 'id', sortable: true },
  { label: 'Full Name', key: 'name', sortable: true },
  { label: 'Email Address', key: 'email', sortable: true },
  { label: 'Created_at', key: 'created_at', sortable: true },
  { label: 'Updated_at', key: 'updated_at', sortable: true },
  { label: 'Status', key: 'status', sortable: true },
  { label: 'Action', key: 'actions' },
])
onMounted(async () => {
  await api.get('getUsers').then((res) => {
    items.value = res.data.users.map((da: any) => ({
      id: da.id,
      name: da.name,
      email: da.email,
      status: da.status === 1 ? 'Active' : 'Passive',
      created_at: da.created_at,
      updated_at: da.updated_at,
      actions: ''
    }))
  })
})
function editItem(item: number) {
  alert(item)
}
function deleteItem(item: any) {
  alert(item)
}
</script>
<template>
  <h1 class="page-title">Users</h1>
  <VaCard>
    <VaCardContent>
      <div class="flex flex-col md:flex-row gap-2 mb-2 justify-between">
        <VaButton @click="showAddUserModal">Add</VaButton>
      </div>
      <DataTable :columns="columns" :items="items" :on-edit="editItem" :on-delete="deleteItem" />
    </VaCardContent>
  </VaCard>
  <VaModal v-slot="{ cancel, ok }" v-model="doShowEditUserModal" size="large" mobile-fullscreen close-button
    hide-default-actions :before-cancel="beforeEditFormModalClose">
    <h1 class="va-h5">{{ userToEdit ? 'Edit user' : 'Add user' }}</h1>
    <EditUserForm ref="editFormRef" :user="userToEdit" :save-button-label="userToEdit ? 'Save' : 'Add'" @close="cancel"
      @save="
        (user) => {
          onUserSaved(user)
          ok()
        }
      " />
  </VaModal>
  <VaModal>

  </VaModal>
</template>
