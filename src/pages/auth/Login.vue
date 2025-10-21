<template>
  <VaForm ref="form" @submit.prevent="submit">
    <h1 class="font-semibold text-4xl mb-4">Admin Log in</h1>
    <VaInput
      v-model="formData.email"
      :rules="[validators.required, validators.email]"
      class="mb-4"
      label="Email"
      type="email"
    />
    <VaValue v-slot="isPasswordVisible" :default-value="false">
      <VaInput
        v-model="formData.password"
        :rules="[validators.required]"
        :type="isPasswordVisible.value ? 'text' : 'password'"
        class="mb-4"
        label="Password"
        @clickAppendInner.stop="isPasswordVisible.value = !isPasswordVisible.value"
      >
        <template #appendInner>
          <VaIcon
            :name="isPasswordVisible.value ? 'mso-visibility_off' : 'mso-visibility'"
            class="cursor-pointer"
            color="secondary"
          />
        </template>
      </VaInput>
    </VaValue>
    <div class="flex justify-center mt-4">
      <VaButton class="w-full" @click="submit"> Login</VaButton>
    </div>
  </VaForm>
</template>

<script lang="ts" setup>
import { reactive } from 'vue'
import { useRouter } from 'vue-router'
import { useForm, useToast } from 'vuestic-ui'
import { validators } from '../../services/utils'
import axios from 'axios'

const { validate } = useForm('form')
const { push } = useRouter()
const { init } = useToast()

const formData = reactive({
  email: '',
  password: '',
  keepLoggedIn: false,
})


const submit = async () => {
  const isValid = validate()
  if(!isValid) return
 try {
    // Send login request to Laravel API
    const response = await axios.post('http://127.0.0.1:8000/api/login', {
      email: formData.email,
      password: formData.password,
    })
    // Save JWT token in localStorage
    const token = response.data.token
    localStorage.setItem('token', token)
    localStorage.setItem('user_id', response.data.user_id[0]['id'])
    init({ message: "You've successfully logged in", color: 'success' })
    push({ name: 'dashboard' })
  } catch (error: any) {
    init({
      message: error.response?.data?.message || 'Login failed. Please check your credentials.',
      color: 'danger',
    })
  }
}
</script>
