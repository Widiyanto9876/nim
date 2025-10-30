<template>
  <main class="container">
    <section class="card">
      <h1>Tugas NIM - Vue + TypeScript</h1>
      <p class="muted">Masukkan NIM Anda untuk melihat hasil tiga soal.</p>
      <div class="input-row">
        <label for="nim">NIM</label>
        <input id="nim" v-model="nim" placeholder="contoh: 230411013" />
      </div>
    </section>

    <section class="card">
      <h2>Soal 1: Pola Segitiga dari NIM</h2>
      <p class="muted">Ambil digit terakhir NIM sebagai tinggi segitiga.</p>
      <pre class="output" v-if="triangle.length">
<code>
<span v-for="(line, idx) in triangle" :key="idx">{{ line }}
</span>
</code>
      </pre>
      <p v-else class="muted">Masukkan NIM untuk melihat pola.</p>
    </section>

    <section class="card">
      <h2>Soal 2: Deret Aritmatika</h2>
      <p class="muted">2 digit terakhir = awal; digit ke-3 dari belakang + 1 = beda.</p>
      <div class="inline">Output (10 angka pertama):</div>
      <div class="chips" v-if="arith.length">
        <span v-for="(n, i) in arith" :key="i" class="chip">{{ n }}</span>
      </div>
      <p v-else class="muted">Masukkan NIM untuk melihat deret.</p>
    </section>

    <section class="card">
      <h2>Soal 3: Bilangan Prima</h2>
      <p class="muted">Batas = (2 digit terakhir) + 10.</p>
      <div class="chips" v-if="primes.length">
        <span v-for="(p, i) in primes" :key="i" class="chip">{{ p }}</span>
      </div>
      <p v-else class="muted">Masukkan NIM untuk melihat bilangan prima.</p>
    </section>
  </main>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import {
  triangleLinesFromNim,
  arithmeticSeriesFromNim,
  primesUpToFromNim,
} from '../utils/nim'

const nim = ref('')

const triangle = computed(() => triangleLinesFromNim(nim.value))
const arith = computed(() => arithmeticSeriesFromNim(nim.value, 10))
const primes = computed(() => primesUpToFromNim(nim.value))
</script>

<style scoped>
.container {
  display: grid;
  gap: 16px;
  padding: 24px;
  max-width: 900px;
  margin: 0 auto;
}
.card {
  background: var(--card);
  border-radius: 12px;
  border: 1px solid #1f2937;
  padding: 16px 18px;
  box-shadow: 0 1px 0 rgba(255,255,255,0.06) inset;
}
h1 {
  margin: 0 0 8px;
  font-size: 20px;
}
h2 {
  margin: 0 0 8px;
  font-size: 18px;
}
.muted { color: var(--muted); }
.input-row { display: grid; gap: 8px; margin-top: 12px; }
input {
  padding: 10px 12px;
  border-radius: 8px;
  border: 1px solid #374151;
  background: #0b1220;
  color: var(--text);
}
.output {
  background: #0b1220;
  border: 1px solid #1f2937;
  padding: 12px;
  border-radius: 8px;
}
.chips { display: flex; flex-wrap: wrap; gap: 8px; }
.chip {
  background: #0b1220;
  border: 1px solid #1f2937;
  padding: 6px 10px;
  border-radius: 999px;
}
.inline { margin: 8px 0; }
</style>