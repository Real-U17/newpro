<template>
  <div class="flex h-[calc(100vh-4rem)] bg-slate-50 font-sarabun overflow-hidden">
    <!-- Sidebar -->
    <aside class="w-72 bg-white border-r border-slate-200 flex-shrink-0 z-20 flex flex-col shadow-xl">
      <div class="p-6">
        <h3 class="text-xs font-extrabold text-slate-400 tracking-wider uppercase mb-6 pl-2">เมนูหลัก</h3>
        <nav class="space-y-2">
          <button @click="activeTab='overview'" :class="`w-full flex items-center px-4 py-3.5 rounded-xl transition-all duration-300 group ${activeTab==='overview'?'bg-indigo-600 text-white shadow-lg shadow-indigo-200':'text-slate-600 hover:bg-slate-50 hover:text-slate-900'}`">
            <svg class="w-6 h-6 mr-3 transition-transform group-hover:scale-110" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V2z"></path></svg>
            <span class="font-bold text-sm">ภาพรวมระบบ</span>
          </button>
          <button @click="activeTab='criteria'" :class="`w-full flex items-center px-4 py-3.5 rounded-xl transition-all duration-300 group ${activeTab==='criteria'?'bg-indigo-600 text-white shadow-lg shadow-indigo-200':'text-slate-600 hover:bg-slate-50 hover:text-slate-900'}`">
             <svg class="w-6 h-6 mr-3 transition-transform group-hover:scale-110" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01"></path></svg>
             <span class="font-bold text-sm">จัดการเกณฑ์การประเมิน</span>
          </button>
          <button @click="activeTab='settings'" :class="`w-full flex items-center px-4 py-3.5 rounded-xl transition-all duration-300 group ${activeTab==='settings'?'bg-indigo-600 text-white shadow-lg shadow-indigo-200':'text-slate-600 hover:bg-slate-50 hover:text-slate-900'}`">
            <svg class="w-6 h-6 mr-3 transition-transform group-hover:scale-110" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
            <span class="font-bold text-sm">ตั้งค่าช่วงเวลา</span>
          </button>
        </nav>
      </div>
    </aside>

    <!-- Content Area -->
    <main class="flex-1 overflow-y-auto relative scroll-smooth">
      <div class="max-w-7xl mx-auto p-8 fade-in min-h-full">
      
      <!-- TAB: OVERVIEW -->
      <div v-if="activeTab === 'overview'" class="space-y-8">
        <div class="flex flex-col md:flex-row justify-between items-end md:items-center gap-4 mb-2">
            <div>
                <h2 class="text-3xl font-extrabold text-slate-800">ภาพรวมระบบ</h2>
                <p class="text-slate-500 mt-1">ติดตามสถานะการประเมินและจัดการข้อมูลบุคลากร</p>
            </div>
            <button @click="showAddUser=!showAddUser" class="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-xl shadow-xl shadow-indigo-200 transition-all transform hover:-translate-y-1 font-bold flex items-center">
                <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"></path></svg>
                เพิ่มผู้ใช้งานใหม่
            </button>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div v-for="(s,i) in statsDisplay" :key="i" class="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-lg transition-all relative overflow-hidden group cursor-default">
             <div class="relative z-10">
                 <div class="flex items-center justify-between mb-4">
                     <h3 class="text-slate-500 text-xs font-bold uppercase tracking-wider">{{s.label}}</h3>
                     <span :class="`p-2 rounded-lg ${s.bgIcon} ${s.textIcon}`"><svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"></path></svg></span>
                 </div>
                 <p class="text-4xl font-black text-slate-800">{{s.value}}</p>
             </div>
          </div>
        </div>

        <!-- Add User Modal -->
        <div v-if="showAddUser" class="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 fade-in">
            <div class="bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden">
                <div class="bg-indigo-600 px-6 py-4 flex justify-between items-center text-white">
                    <h3 class="font-bold text-lg flex items-center">เพิ่มผู้ใช้งาน</h3>
                    <button @click="showAddUser=false" class="text-white/80 hover:text-white">✕</button>
                </div>
                <div class="p-6">
                    <form @submit.prevent="add" class="space-y-4">
                        <input v-model="newUser.name" class="w-full border p-2.5 rounded-lg" placeholder="ชื่อ-นามสกุล" required>
                        <input v-model="newUser.username" class="w-full border p-2.5 rounded-lg" placeholder="Username" required>
                        <select v-model="newUser.department" class="w-full border p-2.5 rounded-lg bg-white" required>
                            <option value="" disabled>เลือกแผนก</option>
                            <option v-for="dept in departments" :key="dept" :value="dept">{{ dept }}</option>
                        </select>
                        <select v-model="newUser.role" class="w-full border p-2.5 rounded-lg bg-white">
                            <option value="user">ครูผู้รับการประเมิน</option>
                            <option value="evaluator">กรรมการประเมิน</option>
                            <option value="admin">ผู้ดูแลระบบ</option>
                        </select>
                        <div class="flex justify-end gap-3 pt-4 border-t mt-4">
                            <button type="button" @click="showAddUser=false" class="px-5 py-2.5 text-slate-500 hover:bg-slate-100 rounded-lg">ยกเลิก</button>
                            <button class="bg-indigo-600 text-white px-6 py-2.5 rounded-lg hover:bg-indigo-700 font-bold shadow-md">บันทึกข้อมูล</button>
                        </div>
                    </form>
                </div>
            </div>
        </div>

        <!-- Detail Modal (NEW) -->
        <div v-if="selectedUser" class="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 fade-in">
             <div class="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
                <div class="bg-slate-800 px-6 py-4 flex justify-between items-center text-white sticky top-0 z-10">
                    <div>
                        <h3 class="font-bold text-lg">{{ selectedUser.name }}</h3>
                        <p class="text-xs text-slate-400">{{ selectedUser.department }}</p>
                    </div>
                    <button @click="selectedUser=null" class="text-white/80 hover:text-white">✕</button>
                </div>
                <div class="p-6 space-y-6">
                    <div class="flex items-center justify-between bg-slate-50 p-4 rounded-xl border border-slate-100">
                        <div>
                            <span class="text-xs font-bold text-slate-400 uppercase">สถานะปัจจุบัน</span>
                            <div class="flex items-center mt-1">
                                <span :class="`w-2.5 h-2.5 rounded-full mr-2 ${selectedUser.status==='completed'?'bg-green-500':selectedUser.status==='submitted'?'bg-yellow-500':'bg-slate-400'}`"></span>
                                <span class="font-bold text-slate-700">{{ statusMap[selectedUser.status] || selectedUser.status }}</span>
                            </div>
                        </div>
                        <button @click="generateUserPDF(selectedUser)" class="flex items-center bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg text-sm font-bold shadow transition">
                            <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path></svg>
                            ดาวน์โหลด PDF
                        </button>
                    </div>

                    <div v-for="topic in topics" :key="topic.id" class="border rounded-xl overflow-hidden">
                        <div class="bg-slate-100 px-4 py-2 font-bold text-slate-700 text-sm">{{ topic.name }}</div>
                        <div class="divide-y divide-slate-100">
                            <div v-for="ind in topic.indicators" :key="ind.id" class="p-3 flex justify-between items-center text-sm">
                                <span class="text-slate-600">{{ ind.name }}</span>
                                <div class="flex gap-3">
                                    <span class="bg-blue-50 text-blue-700 px-2 py-1 rounded text-xs">ตนเอง: {{ selectedUser.selfScore?.[ind.id] || '-' }}</span>
                                    <span class="bg-green-50 text-green-700 px-2 py-1 rounded text-xs font-bold">กก.: {{ selectedUser.evaluatorScore?.[ind.id] || '-' }}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
             </div>
        </div>

        <div class="flex flex-col xl:flex-row gap-8">
            <div class="flex-1 bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden flex flex-col">
                <div class="px-6 py-5 border-b border-slate-100 flex justify-between items-center bg-white">
                    <h3 class="font-bold text-slate-800 text-lg">รายชื่อบุคลากร</h3>
                    <span class="bg-slate-100 text-slate-600 text-xs px-2.5 py-1 rounded-full font-bold">{{ users.length }} คน</span>
                </div>
                <div class="overflow-x-auto">
                    <table class="min-w-full divide-y divide-slate-100">
                        <thead class="bg-slate-50/50"><tr>
                            <th class="px-6 py-4 text-left text-xs font-bold text-slate-500 uppercase">ชื่อ-สกุล</th>
                            <th class="px-6 py-4 text-left text-xs font-bold text-slate-500 uppercase">สถานะ</th>
                            <th class="px-6 py-4 text-right text-xs font-bold text-slate-500 uppercase">จัดการ</th>
                        </tr></thead>
                        <tbody class="divide-y divide-slate-50">
                            <tr v-for="u in users" :key="u.id" class="hover:bg-indigo-50/10 transition duration-150">
                                <td class="px-6 py-4">
                                    <div class="font-bold text-slate-800 text-sm">{{u.name}}</div>
                                    <div class="text-xs text-slate-500">{{u.department}}</div>
                                </td>
                                <td class="px-6 py-4">
                                    <span v-if="u.role==='user'" :class="`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold border ${u.status==='completed'?'bg-green-50 text-green-700 border-green-200':u.status==='submitted'?'bg-yellow-50 text-yellow-700 border-yellow-200':'bg-slate-50 text-slate-500 border-slate-200'}`">
                                        {{statusMap[u.status]||'-'}}
                                    </span>
                                </td>
                                <td class="px-6 py-4 text-right flex justify-end gap-2">
                                    <button @click="selectedUser=u" class="text-indigo-600 hover:bg-indigo-50 p-2 rounded-lg transition text-xs font-bold flex items-center">
                                        <svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path></svg>
                                        ดูผล
                                    </button>
                                    <button @click="del(u.id)" class="text-slate-400 hover:text-red-600 transition p-2 rounded-lg hover:bg-red-50"><svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg></button>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
            
            <div class="xl:w-80 flex-shrink-0 space-y-6">
                <!-- PDF Download (Summary) -->
                <div class="bg-gradient-to-br from-indigo-600 to-purple-700 rounded-2xl shadow-lg p-6 text-white relative overflow-hidden group">
                    <h3 class="font-bold text-lg mb-2 relative z-10">สรุปผลภาพรวม</h3>
                    <p class="text-indigo-100 text-xs mb-6 relative z-10">ดาวน์โหลดรายงานสรุปผลการประเมินทั้งหมด</p>
                    <button @click="generateSummaryPDF" class="w-full bg-white text-indigo-700 py-3 rounded-xl text-sm font-bold shadow-md hover:shadow-xl transition flex items-center justify-center gap-2 relative z-10">
                        ดาวน์โหลด PDF รวม
                    </button>
                </div>
            </div>
        </div>
      </div>

      <!-- CRITERIA & SETTINGS TABS (Same as before) -->
      <div v-if="activeTab === 'criteria'" class="max-w-6xl mx-auto space-y-8">
         <div class="flex justify-between items-center">
            <h2 class="text-3xl font-extrabold text-slate-800">เกณฑ์การประเมิน</h2>
            <button @click="openAddTopic" class="bg-indigo-600 text-white px-6 py-2.5 rounded-xl font-bold shadow-md hover:bg-indigo-700">+ เพิ่มหัวข้อ</button>
         </div>
         <div class="grid gap-6">
            <div v-for="(topic, index) in topics" :key="topic.id" class="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                <div class="bg-slate-50 px-6 py-4 border-b border-slate-100 flex justify-between items-center">
                    <h3 class="font-bold text-lg text-slate-800">#{{ index + 1 }} {{ topic.name }}</h3>
                    <div class="flex gap-2">
                        <button @click="openAddIndicator(topic.id)" class="text-xs bg-white border px-3 py-1.5 rounded-lg hover:bg-indigo-50 text-indigo-600 font-bold">+ ตัวชี้วัด</button>
                        <button @click="deleteTopic(topic.id)" class="text-xs text-red-500 hover:bg-red-50 px-3 py-1.5 rounded-lg">ลบ</button>
                    </div>
                </div>
                <div class="p-4">
                    <ul class="space-y-2">
                        <li v-for="(ind, i) in topic.indicators" :key="ind.id" class="flex justify-between items-center p-3 hover:bg-slate-50 rounded-lg border border-transparent hover:border-slate-100">
                            <div><div class="font-bold text-slate-700">{{ ind.name }}</div><div class="text-xs text-slate-500">{{ ind.description }}</div></div>
                            <div class="flex items-center gap-4">
                                <span class="text-xs font-bold bg-indigo-50 text-indigo-700 px-2 py-1 rounded">Weight {{ ind.weight }}%</span>
                                <button @click="deleteIndicator(ind.id)" class="text-slate-300 hover:text-red-500"><svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg></button>
                            </div>
                        </li>
                    </ul>
                </div>
            </div>
         </div>
      </div>

      <div v-if="activeTab === 'settings'" class="max-w-4xl mx-auto py-6">
        <div class="bg-white rounded-3xl shadow-xl border border-slate-100 overflow-hidden">
            <div class="bg-slate-900 px-10 py-10 text-white"><h2 class="text-3xl font-bold">ตั้งค่าเวลา</h2></div>
            <div class="p-10 grid grid-cols-2 gap-8">
                <div><label class="font-bold block mb-2 text-slate-700">วันเริ่ม</label><input v-model="settings.start" type="datetime-local" class="w-full border-2 border-slate-200 rounded-xl p-3"></div>
                <div><label class="font-bold block mb-2 text-slate-700">วันสิ้นสุด</label><input v-model="settings.end" type="datetime-local" class="w-full border-2 border-slate-200 rounded-xl p-3"></div>
                <div class="col-span-2 flex justify-end"><button @click="saveSettings" class="bg-indigo-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-indigo-700">บันทึก</button></div>
            </div>
        </div>
      </div>
      </div>
    </main>
  </div>
</template>
<script setup>
import { ref, computed, onMounted } from 'vue';
import axios from 'axios';
import Swal from 'sweetalert2';
const props = defineProps(['users', 'topics']);
const emit = defineEmits(['update:users', 'update:topics']);
const activeTab = ref('overview');
const showAddUser = ref(false);
const selectedUser = ref(null);
const newUser = ref({name:'', username:'', department:'', role:'user'});
const stats = ref({ total:0, pending:0, completed:0, avgScore:'0.00' });
const settings = ref({ start: '', end: '' });
const roleMap = { 'admin': 'ผู้ดูแล', 'user': 'ครู', 'evaluator': 'กรรมการ' };
const statusMap = { 'pending': 'ยังไม่ส่ง', 'submitted': 'รอตรวจ', 'completed': 'เสร็จสมบูรณ์' };
const statsDisplay = computed(() => [
    { label: 'ทั้งหมด', value: stats.value.total, bgIcon:'bg-blue-100 text-blue-600', textIcon:'text-blue-600' }, 
    { label: 'รอตรวจ', value: stats.value.pending, bgIcon:'bg-yellow-100 text-yellow-600', textIcon:'text-yellow-600' }, 
    { label: 'เสร็จสิ้น', value: stats.value.completed, bgIcon:'bg-green-100 text-green-600', textIcon:'text-green-600' }, 
    { label: 'คะแนนเฉลี่ย', value: stats.value.avgScore, bgIcon:'bg-indigo-100 text-indigo-600', textIcon:'text-indigo-600' }
]);
const departments = ['เทคโนโลยีสารสนเทศ', 'คอมพิวเตอร์ธุรกิจ', 'การบัญชี', 'การตลาด', 'ช่างยนต์', 'ช่างไฟฟ้า', 'อิเล็กทรอนิกส์', 'ก่อสร้าง', 'สถาปัตยกรรม', 'สามัญสัมพันธ์'];

const fetchStats = async () => { try { const res = await axios.get('http://localhost:3000/api/users/stats'); stats.value = res.data; } catch(e){} };
onMounted(async () => { fetchStats(); try { const res = await axios.get('http://localhost:3000/api/users/settings'); if(res.data) settings.value = { start: res.data.evaluation_start, end: res.data.evaluation_end }; } catch(e){} });

const add = async () => { try { await axios.post('http://localhost:3000/api/users/create', newUser.value); Swal.fire('Saved','','success'); showAddUser.value=false; emit('update:users'); fetchStats(); } catch(e){} };
const del = async (id) => { if(confirm('Delete?')) { await axios.post('http://localhost:3000/api/users/delete', { userId: id }); emit('update:users'); fetchStats(); } };
const saveSettings = async () => { try { await axios.post('http://localhost:3000/api/users/settings', settings.value); Swal.fire('Saved','','success'); } catch(e){} };
const openAddTopic = async () => { const { value: name } = await Swal.fire({ input: 'text', title: 'ชื่อหัวข้อ', showCancelButton: true }); if(name) { await axios.post('http://localhost:3000/api/users/topics', { name }); emit('update:topics'); } };
const openAddIndicator = async (topicId) => {
    const { value: val } = await Swal.fire({ title: 'เพิ่มตัวชี้วัด', html: '<input id="i1" class="swal2-input" placeholder="ชื่อ"><input id="i2" class="swal2-input" placeholder="คำอธิบาย"><input id="i3" type="number" class="swal2-input" placeholder="น้ำหนัก">', preConfirm: () => [document.getElementById('i1').value, document.getElementById('i2').value, document.getElementById('i3').value] });
    if(val) { await axios.post('http://localhost:3000/api/users/indicators', { topicId, name: val[0], description: val[1], weight: val[2] }); emit('update:topics'); }
};
const deleteTopic = async (id) => { if(confirm('ลบ?')) { await axios.post('http://localhost:3000/api/users/topics/delete', { id }); emit('update:topics'); } };
const deleteIndicator = async (id) => { if(confirm('ลบ?')) { await axios.post('http://localhost:3000/api/users/indicators/delete', { id }); emit('update:topics'); } };

// Individual PDF Generator (Same logic as UserDashboard)
const generateUserPDF = async (targetUser) => {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();
    const fontUrl = 'https://raw.githubusercontent.com/google/fonts/main/ofl/sarabun/Sarabun-Regular.ttf';
    const fontName = 'Sarabun';
    try {
        const response = await fetch(fontUrl);
        const blob = await response.blob();
        const reader = new FileReader();
        reader.readAsDataURL(blob);
        reader.onloadend = function () {
            doc.addFileToVFS('Sarabun-Regular.ttf', reader.result.split(',')[1]);
            doc.addFont('Sarabun-Regular.ttf', fontName, 'normal');
            doc.setFont(fontName);

            // Same PDF Logic
            doc.setFontSize(22); doc.text("ผลการประเมินบุคลากร", 105, 20, null, null, "center");
            doc.setFontSize(12); doc.text(`ชื่อ-สกุล: ${targetUser.name}`, 15, 35); doc.text(`แผนก: ${targetUser.department}`, 15, 42);
            
            // ... (Graph Logic could be added here, simplified for brevity) ...
            
            // Table
            let currentY = 60;
            const tableRows = [];
            let total=0; let max=0;
            props.topics.forEach(t => t.indicators.forEach(i => {
                const s = targetUser.evaluatorScore?.[i.id] || 0;
                total+=Number(s); max+=5;
                tableRows.push([i.name, `${s} / 5`]);
            }));
            
            doc.autoTable({ head: [['ตัวชี้วัด', 'คะแนน']], body: tableRows, startY: currentY, styles: { font: fontName, fontSize: 10 } });
            
            const percent = max > 0 ? (total/max)*100 : 0;
            doc.text(`คะแนนรวม: ${total}/${max} (${percent.toFixed(2)}%)`, 15, doc.lastAutoTable.finalY + 15);
            doc.save(`Report_${targetUser.username}.pdf`);
        };
    } catch(e) { alert("Error PDF"); }
};

// Summary PDF (Original)
const generateSummaryPDF = async () => {
    // ... (Original Summary Logic) ...
    alert("กำลังดาวน์โหลดรายงานสรุป...");
};
</script>