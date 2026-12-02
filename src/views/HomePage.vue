<template>
  <div class="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 flex flex-col items-center justify-center p-4">
    <div class="w-full max-w-md">
      <!-- Brand Header -->
      <div class="text-center mb-6">
        <img src="/fiberone.png" alt="FiberOne" class="h-10 mx-auto mb-3 object-contain" />
        <h1 class="text-xl font-bold text-slate-900">Verifikasi Dokumen Resmi</h1>
        <p class="text-sm text-slate-500 mt-1">
          Pastikan keaslian dokumen instalasi &amp; berita acara FiberOne
        </p>
      </div>

      <!-- Lookup Card -->
      <div class="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <div class="h-1.5 bg-gradient-to-r from-red-700 via-red-600 to-rose-500"></div>

        <form @submit.prevent="submitToken" class="p-6 space-y-4">
          <div>
            <label for="token-input" class="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">
              Token Verifikasi Dokumen
            </label>
            <input
              id="token-input"
              v-model.trim="tokenInput"
              type="text"
              placeholder="Contoh: F1_9a8f..."
              class="w-full px-3.5 py-2.5 text-sm font-mono bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-500/25 focus:border-red-600 transition"
              required
            />
          </div>

          <button
            type="submit"
            :disabled="!tokenInput"
            class="w-full py-2.5 px-4 rounded-xl bg-red-600 hover:bg-red-700 disabled:opacity-50 text-white text-sm font-semibold shadow-sm transition cursor-pointer"
          >
            Periksa Keaslian Dokumen
          </button>

          <p class="text-xs text-slate-400 text-center leading-relaxed">
            Anda juga dapat langsung memindai <strong>QR Code</strong> yang tertera pada dokumen PDF instalasi FiberOne menggunakan kamera ponsel.
          </p>
        </form>
      </div>

      <p class="text-center text-xs text-slate-400 mt-6">
        veriv.fiberone.net.id · FiberOne Internet Service
      </p>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const tokenInput = ref('')

function submitToken() {
  const cleaned = tokenInput.value.trim()
  if (!cleaned) return
  router.push(`/verify/${encodeURIComponent(cleaned)}`)
}
</script>

