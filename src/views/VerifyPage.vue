<template>
  <div class="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 flex flex-col items-center justify-center p-4 py-8">
    <div class="w-full max-w-lg">
      <!-- Top Brand Bar -->
      <div class="flex items-center justify-between mb-4 px-1">
        <router-link to="/" class="flex items-center gap-2">
          <img src="/fiberone.png" alt="FiberOne" class="h-8 object-contain" />
        </router-link>
        <span class="text-[11px] font-semibold text-slate-500 bg-white border border-slate-200 rounded-full px-3 py-1">
          veriv.fiberone.net.id
        </span>
      </div>

      <!-- Loading -->
      <div v-if="loading" class="bg-white rounded-2xl shadow-sm border border-slate-200 p-12 text-center">
        <div class="w-10 h-10 border-4 border-red-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
        <p class="text-slate-600 text-sm font-medium">Memverifikasi keaslian dokumen FiberOne...</p>
      </div>

      <!-- Valid Document -->
      <div v-else-if="doc" class="bg-white rounded-2xl shadow-md border border-slate-200 overflow-hidden">
        <!-- Verified Header -->
        <div class="bg-gradient-to-r from-emerald-600 to-teal-600 px-6 py-5 text-white">
          <div class="flex items-center justify-between gap-3">
            <div class="flex items-center gap-3">
              <div class="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center shrink-0">
                <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <h1 class="font-bold text-lg leading-tight">Dokumen Valid</h1>
                <p class="text-emerald-100 text-xs mt-0.5">Asli &amp; terdaftar resmi di sistem FiberOne</p>
              </div>
            </div>
            <span class="text-[10px] font-bold tracking-wider uppercase bg-white/20 border border-white/30 px-2.5 py-1 rounded-full">
              Terverifikasi
            </span>
          </div>
        </div>

        <!-- Body -->
        <div class="p-6 space-y-5">
          <!-- Document Metadata -->
          <div class="bg-slate-50 border border-slate-200/80 rounded-xl p-4 space-y-2.5">
            <div class="flex justify-between gap-4 text-sm">
              <span class="text-slate-500 shrink-0">Jenis Dokumen</span>
              <span class="font-semibold text-slate-900 text-right">{{ doc.tipe_label }}</span>
            </div>
            <div class="flex justify-between gap-4 text-sm">
              <span class="text-slate-500 shrink-0">Nomor Dokumen</span>
              <span class="font-semibold text-slate-900 font-mono text-xs bg-white px-2 py-0.5 rounded border border-slate-200">
                {{ doc.nomor_lengkap }}
              </span>
            </div>
            <div class="flex justify-between gap-4 text-sm">
              <span class="text-slate-500 shrink-0">Periode</span>
              <span class="font-semibold text-slate-800">{{ doc.bulan_nama || doc.bulan }} {{ doc.tahun }}</span>
            </div>
            <div v-if="doc.issued_at" class="flex justify-between gap-4 text-sm">
              <span class="text-slate-500 shrink-0">Tanggal Terbit</span>
              <span class="font-medium text-slate-700 text-right">{{ formatDate(doc.issued_at) }}</span>
            </div>
            <div class="border-t border-slate-200 pt-2.5 space-y-2">
              <div v-if="doc.ticket_id" class="flex justify-between gap-4 text-sm">
                <span class="text-slate-500 shrink-0">ID Tiket</span>
                <span class="font-mono text-xs font-semibold text-slate-800">{{ doc.ticket_id }}</span>
              </div>
              <div v-if="doc.subscription_id" class="flex justify-between gap-4 text-sm">
                <span class="text-slate-500 shrink-0">ID Pelanggan</span>
                <span class="font-mono text-xs font-semibold text-slate-800">{{ doc.subscription_id }}</span>
              </div>
              <div v-if="doc.customer_nama" class="flex justify-between gap-4 text-sm">
                <span class="text-slate-500 shrink-0">Pelanggan</span>
                <span class="font-semibold text-slate-900 text-right">{{ doc.customer_nama }}</span>
              </div>
              <div v-if="doc.paket_nama" class="flex justify-between gap-4 text-sm">
                <span class="text-slate-500 shrink-0">Paket Layanan</span>
                <span class="font-semibold text-red-700 text-right">{{ doc.paket_nama }}</span>
              </div>
            </div>
          </div>

          <!-- Customer Digital Signature Status -->
          <div
            class="rounded-xl p-3.5 border flex items-center gap-3"
            :class="doc.customer_signed ? 'bg-emerald-50/70 border-emerald-200' : 'bg-slate-50 border-slate-200'"
          >
            <div
              class="w-9 h-9 rounded-full flex items-center justify-center shrink-0"
              :class="doc.customer_signed ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-200 text-slate-500'"
            >
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                  d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
              </svg>
            </div>
            <div class="min-w-0">
              <p class="text-xs font-semibold" :class="doc.customer_signed ? 'text-emerald-800' : 'text-slate-600'">
                {{ doc.customer_signed ? 'TTD Digital Pelanggan Tercatat' : 'TTD Pelanggan (Fisik / Basah)' }}
              </p>
              <p class="text-xs text-slate-500 truncate">
                <template v-if="doc.customer_signed">
                  {{ doc.customer_signer_name }}
                  <span v-if="doc.customer_signed_at"> · {{ formatDate(doc.customer_signed_at) }}</span>
                </template>
                <template v-else>
                  Persetujuan pelanggan menggunakan tanda tangan fisik pada cetakan.
                </template>
              </p>
            </div>
          </div>

          <!-- Signers -->
          <div v-if="doc.signers?.length">
            <p class="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2.5">
              Pihak Penandatangan
            </p>
            <div class="space-y-2">
              <div
                v-for="(signer, idx) in doc.signers"
                :key="`${signer.role}-${idx}`"
                class="flex items-center justify-between gap-3 px-3.5 py-2.5 bg-slate-50 border border-slate-200/70 rounded-xl"
              >
                <div class="flex items-center gap-3 min-w-0">
                  <div class="w-8 h-8 bg-red-50 text-red-600 rounded-full flex items-center justify-center shrink-0">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                        d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                  </div>
                  <div class="min-w-0">
                    <p class="text-[11px] text-slate-400 font-medium">{{ signer.role }}</p>
                    <p class="text-sm font-semibold text-slate-800 truncate">{{ signer.nama }}</p>
                  </div>
                </div>
                <span class="text-[10px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full shrink-0">
                  Sah
                </span>
              </div>
            </div>
          </div>
        </div>

        <!-- Footer -->
        <div class="px-6 py-3.5 bg-slate-50 border-t border-slate-100 flex items-center justify-between text-xs text-slate-400">
          <span>Diverifikasi oleh sistem FiberOne</span>
          <span class="font-medium text-slate-500">fiberone.net.id</span>
        </div>
      </div>

      <!-- Invalid Document -->
      <div v-else class="bg-white rounded-2xl shadow-md border border-slate-200 overflow-hidden">
        <div class="bg-gradient-to-r from-red-600 to-rose-600 px-6 py-5 text-white">
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center shrink-0">
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div>
              <h1 class="font-bold text-lg leading-tight">Dokumen Tidak Valid</h1>
              <p class="text-red-100 text-xs mt-0.5">Dokumen tidak ditemukan atau QR code tidak terdaftar</p>
            </div>
          </div>
        </div>

        <div class="p-6 text-center space-y-4">
          <div class="bg-slate-50 border border-slate-200 rounded-xl p-3">
            <p class="text-[11px] text-slate-400 uppercase font-semibold mb-1">Token yang Diperiksa</p>
            <code class="text-xs font-mono text-slate-700 break-all">{{ token }}</code>
          </div>

          <p class="text-xs text-slate-500 leading-relaxed">
            Jika Anda yakin dokumen ini resmi dari FiberOne, silakan hubungi layanan pelanggan kami di
            <strong class="text-slate-700">0815 6464 2022</strong> atau <strong class="text-slate-700">noc@fiberone.net.id</strong>.
          </p>

          <router-link
            to="/"
            class="inline-flex items-center justify-center px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold transition"
          >
            Periksa Token Lain
          </router-link>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue'
import { useRoute } from 'vue-router'
import { verifyDocument } from '../api/verify'

const route   = useRoute()
const token   = ref(route.params.token || '')
const loading = ref(true)
const doc     = ref(null)

async function fetchVerification(targetToken) {
  loading.value = true
  doc.value = null
  try {
    const res = await verifyDocument(targetToken)
    if (res.data?.valid) {
      doc.value = res.data
    }
  } catch {
    doc.value = null
  } finally {
    loading.value = false
  }
}

function formatDate(val) {
  if (!val) return '-'
  const d = new Date(val.replace(' ', 'T'))
  if (Number.isNaN(d.getTime())) return val
  return new Intl.DateTimeFormat('id-ID', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(d) + ' WIB'
}

onMounted(() => fetchVerification(token.value))
watch(() => route.params.token, (next) => {
  token.value = next || ''
  fetchVerification(token.value)
})
</script>

