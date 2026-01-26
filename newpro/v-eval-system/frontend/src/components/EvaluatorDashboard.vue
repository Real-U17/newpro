<template>
  <div class="max-w-7xl mx-auto px-4 fade-in py-8">
    <div v-if="!selectedUser">
      <h2 class="text-3xl font-bold text-gray-800 mb-2">รายการรอประเมิน</h2>
      <p class="text-gray-500 mb-8">เลือกรายชื่อบุคลากรเพื่อดำเนินการประเมินผล</p>
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <div v-for="user in submittedUsers" :key="user.id" class="group bg-white p-8 rounded-3xl shadow-sm hover:shadow-xl transition-all border border-gray-100 relative overflow-hidden cursor-pointer" @click="user.status !== 'completed' && (selectedUser = user)">
          <div :class="`absolute top-0 left-0 w-2 h-full ${user.status === 'completed' ? 'bg-green-500' : 'bg-yellow-400'}`"></div>
          <div class="flex justify-between items-start mb-4">
             <div class="h-12 w-12 rounded-2xl bg-gray-100 flex items-center justify-center text-xl font-bold text-gray-600 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                {{ user.name.charAt(0) }}
             </div>
             <span :class="`px-3 py-1 rounded-full text-xs font-bold ${user.status === 'completed' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`">
                {{ user.status === 'completed' ? 'เสร็จสิ้น' : 'รอประเมิน' }}
             </span>
          </div>
          <h3 class="font-bold text-xl text-gray-800 mb-1 group-hover:text-indigo-600 transition">{{ user.name }}</h3>
          <p class="text-sm text-gray-500 mb-6">{{ user.department }}</p>
          <button v-if="user.status !== 'completed'" class="w-full bg-indigo-50 text-indigo-600 py-3 rounded-xl font-bold hover:bg-indigo-600 hover:text-white transition-all flex items-center justify-center">
             เริ่มการประเมิน <svg class="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
          </button>
          <button v-else class="w-full bg-gray-100 text-gray-400 py-3 rounded-xl font-bold cursor-not-allowed">
             ดำเนินการแล้ว
          </button>
        </div>
      </div>
    </div>
    <div v-else class="bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-200">
      <div class="bg-gray-900 px-10 py-8 text-white flex justify-between items-center">
        <div>
            <h2 class="text-2xl font-bold">ประเมินผล: {{selectedUser.name}}</h2>
            <p class="text-gray-400 text-sm mt-1">{{ selectedUser.department }}</p>
        </div>
        <button @click="selectedUser=null" class="bg-white/10 hover:bg-white/20 text-white px-4 py-2 rounded-lg text-sm transition">ยกเลิก</button>
      </div>
      <div class="p-10 space-y-8">
        <div v-for="t in topics" :key="t.id" class="border border-gray-200 rounded-2xl overflow-hidden">
          <div class="bg-gray-50 px-6 py-4 font-bold text-gray-700 border-b border-gray-200">{{t.name}}</div>
          <div class="divide-y divide-gray-100">
            <div v-for="ind in t.indicators" :key="ind.id" class="p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 bg-white hover:bg-gray-50 transition">
              <div class="lg:col-span-6">
                <div class="font-bold text-gray-800">{{ind.name}}</div>
                <div class="text-sm text-gray-500 mt-1">{{ind.desc}}</div>
                <div class="mt-3 inline-flex items-center text-xs bg-blue-50 text-blue-700 px-2 py-1 rounded border border-blue-100">
                    <span class="font-bold mr-2">ตนเองประเมิน:</span>
                    <span class="text-lg">{{selectedUser.selfScore[ind.id]||'-'}}</span>
                </div>
              </div>
              <div class="lg:col-span-6 flex flex-col justify-center">
                <div class="flex items-center gap-3 justify-end">
                  <span class="text-sm font-bold text-gray-400 uppercase tracking-wide">คะแนนกรรมการ</span>
                  <div class="flex bg-gray-100 p-1 rounded-xl">
                      <button v-for="s in 5" :key="s" @click="scores[ind.id]=s" :class="`w-10 h-10 rounded-lg font-bold text-sm transition-all ${scores[ind.id]===s?'bg-white text-indigo-600 shadow-sm ring-1 ring-black/5':'text-gray-400 hover:text-gray-600'}`">{{s}}</button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="flex justify-end pt-4">
            <button @click="submit" class="bg-indigo-600 text-white px-10 py-4 rounded-xl font-bold shadow-lg shadow-indigo-200 hover:bg-indigo-700 transition transform hover:-translate-y-1">ยืนยันผลการประเมิน</button>
        </div>
      </div>
    </div>
  </div>
</template>
<script setup>
import { ref, computed } from 'vue';
import axios from 'axios';
import Swal from 'sweetalert2';
const props = defineProps(['users', 'topics']);
const emit = defineEmits(['update:users']);
const selectedUser = ref(null);
const scores = ref({});
const submittedUsers = computed(() => props.users.filter(u=>u.status!=='pending'));

const submit = () => {
  Swal.fire({title:'ยืนยันผล?', icon:'warning', showCancelButton:true, confirmButtonColor:'#4f46e5', confirmButtonText:'ยืนยัน'}).then(async res=>{
    if(res.isConfirmed){
      try {
        await axios.post('http://localhost:3000/api/users/submit-evaluation', {
            userId: selectedUser.value.id, scores: scores.value
        });
        emit('update:users');
        selectedUser.value=null;
        Swal.fire('เรียบร้อย','บันทึกผลการประเมินแล้ว','success');
      } catch(e) { Swal.fire('Error','','error'); }
    }
  });
}
</script>