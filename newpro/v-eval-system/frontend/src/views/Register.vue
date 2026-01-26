<template>
  <div class="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-900 to-purple-800 font-sarabun p-4">
    <div class="bg-white p-8 rounded-2xl shadow-2xl w-full max-w-md fade-in">
      <div class="text-center mb-6">
        <h2 class="text-3xl font-bold text-gray-800">ลงทะเบียนใหม่</h2>
        <p class="text-gray-500 mt-2">สร้างบัญชีผู้ใช้งาน V-Evaluation</p>
      </div>
      
      <form @submit.prevent="handleRegister" class="space-y-4">
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">ชื่อ-นามสกุล</label>
          <input v-model="form.name" type="text" class="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 outline-none" required placeholder="นายรักเรียน เพียรศึกษา" />
        </div>

        <div class="grid grid-cols-2 gap-4">
            <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">ชื่อผู้ใช้ (Login)</label>
                <input v-model="form.username" type="text" class="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 outline-none" required placeholder="teacher01" />
            </div>
            <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">แผนกวิชา</label>
                <select v-model="form.department" class="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 outline-none bg-white" required>
                    <option value="" disabled>เลือกแผนกวิชา</option>
                    <option v-for="dept in departments" :key="dept" :value="dept">{{ dept }}</option>
                </select>
            </div>
        </div>

        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">รหัสผ่าน</label>
          <input v-model="form.password" type="password" class="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 outline-none" required placeholder="••••••" />
        </div>

        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">ยืนยันรหัสผ่าน</label>
          <input v-model="form.confirmPassword" type="password" class="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 outline-none" required placeholder="••••••" />
        </div>

        <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">บทบาท</label>
            <select v-model="form.role" class="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 outline-none bg-white">
                <option value="user">ครูผู้สอน (User)</option>
                <option value="evaluator">กรรมการ (Evaluator)</option>
                <option value="admin">ผู้ดูแลระบบ (Admin)</option>
            </select>
        </div>
        
        <div v-if="errorMsg" class="text-red-500 text-sm text-center bg-red-50 p-2 rounded">{{ errorMsg }}</div>

        <button type="submit" :disabled="loading" class="w-full bg-green-600 text-white py-3 rounded-lg font-bold hover:bg-green-700 transition shadow-lg transform hover:-translate-y-0.5">
          {{ loading ? 'กำลังบันทึก...' : 'สมัครสมาชิก' }}
        </button>
      </form>
      
      <div class="mt-6 text-center">
        <button @click="$router.push('/login')" class="text-indigo-600 hover:text-indigo-800 text-sm font-medium">
          ← กลับหน้าเข้าสู่ระบบ
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { useAuthStore } from '../stores/auth';
import Swal from 'sweetalert2';

const router = useRouter();
const authStore = useAuthStore();

const form = ref({
    name: '',
    username: '',
    password: '',
    confirmPassword: '',
    department: '',
    role: 'user'
});

const departments = [
    'เทคโนโลยีสารสนเทศ',
    'คอมพิวเตอร์ธุรกิจ',
    'การบัญชี',
    'การตลาด',
    'การเลขานุการ',
    'การโรงแรม',
    'ช่างยนต์',
    'ช่างไฟฟ้ากำลัง',
    'อิเล็กทรอนิกส์',
    'ก่อสร้าง',
    'สถาปัตยกรรม',
    'สามัญสัมพันธ์',
    'บริหารงานทั่วไป'
];

const errorMsg = ref('');
const loading = ref(false);

const handleRegister = async () => {
  if (form.value.password !== form.value.confirmPassword) {
      errorMsg.value = 'รหัสผ่านไม่ตรงกัน';
      return;
  }
  if (!form.value.department) {
      errorMsg.value = 'กรุณาเลือกแผนกวิชา';
      return;
  }

  loading.value = true;
  errorMsg.value = '';

  try {
    await authStore.register(form.value);
    
    Swal.fire({
        icon: 'success',
        title: 'ลงทะเบียนสำเร็จ',
        text: 'กรุณาเข้าสู่ระบบด้วยบัญชีใหม่ของคุณ',
        timer: 2000,
        showConfirmButton: false
    });
    router.push('/login');

  } catch (err) {
    errorMsg.value = err;
  } finally {
    loading.value = false;
  }
};
</script>