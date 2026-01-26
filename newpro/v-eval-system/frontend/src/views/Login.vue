<template>
  <div class="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-900 to-purple-800 font-sarabun p-4">
    <div class="bg-white p-8 rounded-2xl shadow-2xl w-full max-w-md fade-in">
      <div class="text-center mb-8">
        <div class="flex justify-center mb-4">
            <img src="/logo.png" alt="Logo" class="h-24 w-auto object-contain" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';" />
            <div class="hidden bg-indigo-100 w-20 h-20 rounded-full items-center justify-center text-indigo-600 shadow-sm border border-indigo-200">
                <svg class="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
            </div>
        </div>
        <h2 class="text-3xl font-bold text-gray-800">เข้าสู่ระบบ</h2>
        <p class="text-gray-500 mt-2">ระบบประเมินบุคลากร</p>
      </div>
      <form @submit.prevent="handleLogin" class="space-y-6">
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">ชื่อผู้ใช้งาน</label>
          <input v-model="username" type="text" class="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 outline-none transition" required placeholder="เช่น admin, teacher1" />
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">รหัสผ่าน</label>
          <input v-model="password" type="password" class="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 outline-none transition" required placeholder="••••••" />
          <div class="text-right mt-1">
            <button type="button" @click="$router.push('/forgot-password')" class="text-xs text-indigo-500 hover:text-indigo-700">ลืมรหัสผ่าน?</button>
          </div>
        </div>
        <div v-if="errorMsg" class="text-red-500 text-sm text-center bg-red-50 p-2 rounded">{{ errorMsg }}</div>
        <button type="submit" :disabled="loading" class="w-full bg-indigo-600 text-white py-3 rounded-lg font-bold hover:bg-indigo-700 transition shadow-lg transform hover:-translate-y-0.5">
          {{ loading ? 'กำลังตรวจสอบ...' : 'เข้าสู่ระบบ' }}
        </button>
      </form>
      <div class="mt-4 text-center">
        <span class="text-gray-500 text-sm">ยังไม่มีบัญชี? </span>
        <button @click="$router.push('/register')" class="text-indigo-600 hover:text-indigo-800 font-bold text-sm">สมัครสมาชิกใหม่</button>
      </div>
    </div>
  </div>
</template>
<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { useAuthStore } from '../stores/auth';
const router = useRouter();
const authStore = useAuthStore();
const username = ref('');
const password = ref('');
const errorMsg = ref('');
const loading = ref(false);
const handleLogin = async () => {
  loading.value = true;
  errorMsg.value = '';
  try {
    await authStore.login(username.value, password.value);
    router.push('/dashboard');
  } catch (err) {
    errorMsg.value = err;
  } finally {
    loading.value = false;
  }
};
</script>