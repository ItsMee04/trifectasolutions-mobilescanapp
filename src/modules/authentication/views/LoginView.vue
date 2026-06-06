<template>
  <div class="account-page">
    <div class="main-wrapper">
      <div class="account-content">
        <div class="login-wrapper login-new">
          <div class="container">
            <div class="login-content user-login">
              <div class="login-logo">
                <img src="/assets/img/logo.png" alt="img" />
                <a href="#" class="login-logo logo-white">
                  <img src="/assets/img/logo-white.png" alt="img" />
                </a>
              </div>

              <form @submit.prevent="handleLogin">
                <div class="login-userset">
                  <div class="login-userheading">
                    <h3>Sign In</h3>
                    <h4>Access the Dreamspos panel using your email and passcode.</h4>
                  </div>

                  <div class="form-login">
                    <label class="form-label">Email Address</label>
                    <div class="form-addons">
                      <input ref="emailInput" type="text" v-model="email"
                        :class="['form-control', { 'is-invalid border-danger': errors.email }]"
                        :style="errors.email ? 'background-image: none !important; padding-right: 12px;' : ''"
                        placeholder="Masukkan email Anda" />
                      <img src="/assets/img/icons/mail.svg" alt="img" />
                    </div>
                  </div>

                  <div class="form-login">
                    <label>Password</label>
                    <div class="pass-group">
                      <input ref="passwordInput" :type="isPasswordVisible ? 'text' : 'password'" v-model="password"
                        :class="['pass-input', { 'is-invalid border-danger': errors.password }]"
                        :style="errors.password ? 'background-image: none !important; padding-right: 40px;' : ''"
                        placeholder="Masukkan password Anda" />
                      <span :class="['fas', 'toggle-password', isPasswordVisible ? 'fa-eye' : 'fa-eye-slash']"
                        @click="togglePasswordVisibility"></span>
                    </div>
                  </div>

                  <div class="form-login authentication-check">
                    <div class="row">
                      <div class="col-6">
                        <div class="custom-control custom-checkbox">
                          <label class="checkboxs ps-4 mb-0 pb-0 line-height-1">
                            <input type="checkbox" />
                            <span class="checkmarks"></span>Remember me
                          </label>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div class="form-login">
                    <button class="btn btn-login d-flex align-items-center justify-content-center" :disabled="isLoading"
                      type="submit">
                      <div v-if="isLoading" class="d-flex align-items-center gap-2">
                        <span class="spinner-border spinner-border-sm text-white" role="status"
                          aria-hidden="true"></span>
                        <span>Memuat data...</span>
                      </div>

                      <span v-else>Sign In</span>
                    </button>
                  </div>
                </div>
              </form>
            </div>

            <div class="my-4 d-flex justify-content-center align-items-center copyright-text">
              <p>Copyright &copy; 2026 DreamsPOS. All rights reserved</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted, watch, nextTick } from 'vue'
import { useAuthentication } from '../composables/useAuthentication'

const { email, password, isLoading, errors, focusedField, handleLogin } = useAuthentication()

const emailInput = ref<HTMLInputElement | null>(null)
const passwordInput = ref<HTMLInputElement | null>(null)

const isPasswordVisible = ref(false)
const togglePasswordVisibility = () => {
  isPasswordVisible.value = !isPasswordVisible.value
}

watch(focusedField, async (newField) => {
  if (newField) {
    await nextTick()
    if (newField === 'email' && emailInput.value) {
      emailInput.value.focus()
    } else if (newField === 'password' && passwordInput.value) {
      passwordInput.value.focus()
    }
  }
})

onMounted(() => {
  document.body.classList.add('account-page')
})

onUnmounted(() => {
  document.body.classList.remove('account-page')
})
</script>