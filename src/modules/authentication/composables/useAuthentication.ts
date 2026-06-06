import { ref } from 'vue'
import { toastify } from '@/utilities/toast'

export function useAuthentication() {
    const email = ref('')
    const password = ref('')
    const isLoading = ref(false)

    // State baru untuk manajemen error UI dan fokus input
    const errors = ref({
        email: false,
        password: false
    })
    const focusedField = ref<'email' | 'password' | null>(null)

    const validate = () => {
        // Reset status error dan fokus setiap kali validasi dimulai
        errors.value.email = false
        errors.value.password = false
        focusedField.value = null

        if (!email.value && !password.value) {
            toastify.error('Email dan password wajib diisi.')
            errors.value.email = true
            errors.value.password = true
            focusedField.value = 'email' // Fokus ke field pertama yang error
            return false
        }

        if (!email.value) {
            toastify.error('Email tidak boleh kosong.')
            errors.value.email = true
            focusedField.value = 'email'
            return false
        }

        if (!email.value.includes('@')) {
            toastify.error('Format email tidak valid.')
            errors.value.email = true
            focusedField.value = 'email'
            return false
        }

        if (!password.value) {
            toastify.error('Password tidak boleh kosong.')
            errors.value.password = true
            focusedField.value = 'password'
            return false
        }

        return true
    }

    const handleLogin = async () => {
        if (!validate()) {
            return
        }

        try {
            isLoading.value = true
            await new Promise((resolve) => setTimeout(resolve, 1500))

            toastify.success('Selamat datang di DreamsPOS.')
        } catch (error) {
            toastify.error('Terjadi kesalahan sistem.')
        } finally {
            isLoading.value = false
        }
    }

    return {
        email,
        password,
        isLoading,
        errors,          // Di-ekspos agar bisa dibaca Component
        focusedField,    // Di-ekspos agar bisa dibaca Component
        handleLogin
    }
}