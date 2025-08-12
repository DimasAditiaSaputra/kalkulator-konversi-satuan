<script setup>
import { ref, watch } from "vue";

const satuan = ref([
  {
    name: "Milidetik (ms)",
    value: "ms",
    formula: { toS: (v) => v / 1000, fromS: (v) => v * 1000 },
  },
  {
    name: "Detik (s)",
    value: "s",
    formula: { toS: (v) => v, fromS: (v) => v },
  },
  {
    name: "Menit (min)",
    value: "min",
    formula: { toS: (v) => v * 60, fromS: (v) => v / 60 },
  },
  {
    name: "Jam (h)",
    value: "h",
    formula: { toS: (v) => v * 3600, fromS: (v) => v / 3600 },
  },
  {
    name: "Hari (day)",
    value: "day",
    formula: { toS: (v) => v * 86400, fromS: (v) => v / 86400 },
  },
  {
    name: "Minggu (week)",
    value: "week",
    formula: { toS: (v) => v * 604800, fromS: (v) => v / 604800 },
  },
]);

const inputValue = ref(0);
const fromUnit = ref("s");
const toUnit = ref("min");
const result = ref(0);

function convert() {
  const fromFormula = satuan.value.find(
    (u) => u.value === fromUnit.value
  ).formula;
  const toFormula = satuan.value.find((u) => u.value === toUnit.value).formula;

  // Konversi ke detik dulu, lalu ke satuan tujuan
  const inSeconds = fromFormula.toS(inputValue.value);
  result.value = toFormula.fromS(inSeconds);
}

// jalankan otomatis kalau input berubah
watch([inputValue, fromUnit, toUnit], convert);

// pertama kali hitung
convert();
</script>

<template>
  <div class="satuan-waktu">
    <h1 style="text-align: center">Konversi Satuan Waktu</h1>
    <!-- Kalkulator Konversi -->
    <div class="calculator">
      <!-- input group -->
      <div class="input-group">
        <input type="number" v-model="inputValue" step="any" />
        <select v-model="fromUnit">
          <option v-for="item in satuan" :value="item.value">
            {{ item.name }}
          </option>
        </select>
      </div>

      <!-- arrow -->
      <div class="conversion-arrow">
        <span>→</span>
      </div>

      <!-- output group -->
      <div class="output-group">
        <input type="number" :value="result.toFixed(6)" readonly />
        <select v-model="toUnit">
          <option v-for="item in satuan" :value="item.value">
            {{ item.name }}
          </option>
        </select>
      </div>
    </div>

    <!-- learn -->
    <div class="container-guide">
      <div class="pengertian">
        <h2>Pengertian Satuan Waktu</h2>
        <p>
          Waktu adalah besaran yang menyatakan durasi atau interval antara dua
          kejadian. Satuan waktu baku dalam Sistem Internasional (SI) adalah
          detik (s). Konversi satuan waktu berbasis 60 (untuk menit dan jam) dan
          24 (untuk hari).
        </p>
      </div>
      <div class="cara">
        <h2>Cara Menggunakan Kalkulator</h2>
        <p>
          1. Masukkan nilai waktu yang ingin dikonversi<br />
          2. Pilih satuan asal (dari)<br />
          3. Pilih satuan tujuan (ke)<br />
          4. Hasil konversi akan muncul secara otomatis
        </p>
      </div>
      <div class="rumus">
        <h2>Rumus Konversi</h2>
        <p>
          <strong>Milidetik ke Detik:</strong> 1 ms = 0.001 s<br />
          <strong>Detik ke Menit:</strong> 1 min = 60 s<br />
          <strong>Menit ke Jam:</strong> 1 h = 60 min = 3600 s<br />
          <strong>Jam ke Hari:</strong> 1 day = 24 h = 86400 s<br />
          <strong>Hari ke Minggu:</strong> 1 week = 7 day = 604800 s<br />
        </p>
      </div>
      <div class="conversion-table">
        <h3>Tabel Konversi Satuan Waktu</h3>
        <table>
          <tr>
            <th>Satuan</th>
            <th>Dalam Detik</th>
            <th>Dalam Menit</th>
            <th>Dalam Jam</th>
          </tr>
          <tr>
            <td>1 Milidetik</td>
            <td>0.001 s</td>
            <td>0.00001667 min</td>
            <td>0.0000002778 h</td>
          </tr>
          <tr>
            <td>1 Detik</td>
            <td>1 s</td>
            <td>0.01667 min</td>
            <td>0.0002778 h</td>
          </tr>
          <tr>
            <td>1 Menit</td>
            <td>60 s</td>
            <td>1 min</td>
            <td>0.01667 h</td>
          </tr>
          <tr>
            <td>1 Jam</td>
            <td>3600 s</td>
            <td>60 min</td>
            <td>1 h</td>
          </tr>
          <tr>
            <td>1 Hari</td>
            <td>86400 s</td>
            <td>1440 min</td>
            <td>24 h</td>
          </tr>
          <tr>
            <td>1 Minggu</td>
            <td>604800 s</td>
            <td>10080 min</td>
            <td>168 h</td>
          </tr>
        </table>
      </div>
      <div class="contoh">
        <h2>Contoh Konversi</h2>
        <p>
          • 1 jam = 60 menit = 3600 detik<br />
          • 1 hari = 24 jam = 1440 menit<br />
          • 1 minggu = 7 hari = 168 jam<br />
          • 1000 milidetik = 1 detik<br />
          • 90 menit = 1.5 jam
        </p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.satuan-waktu {
  max-width: 800px;
  margin: 0 auto;
  padding: 20px;
  font-family: Arial, sans-serif;
}

h1 {
  color: var(--color-headline);
  margin-bottom: 30px;
  font-size: 1.8rem;
}

h2 {
  color: #2c3e50;
  margin-top: 25px;
  border-bottom: 1px solid #e3b82a;
  padding-bottom: 5px;
}

/* container guide start */
.container-guide {
  display: flex;
  flex-direction: column;
  justify-content: left;
  background: #f8f9fa;
  padding: 20px;
  border-radius: 10px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
}

.conversion-table {
  margin: 20px 0;
  overflow-x: auto;
}

table {
  width: 100%;
  border-collapse: collapse;
  margin: 15px 0;
}

th,
td {
  border: 1px solid #ddd;
  padding: 8px 12px;
  text-align: left;
}

th {
  background-color: #f2f2f2;
}

tr:nth-child(even) {
  background-color: #f9f9f9;
}

/* kalkulator start */
.calculator {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 20px;
  margin-bottom: 40px;
  background: #f8f9fa;
  padding: 20px;
  border-radius: 10px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
}

.input-group,
.output-group {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

input {
  padding: 10px;
  border: 1px solid #ddd;
  border-radius: 5px;
  font-size: 16px;
}

select {
  padding: 10px;
  border: 1px solid #ddd;
  border-radius: 5px;
  font-size: 16px;
  background: white;
}

.conversion-arrow {
  font-size: 24px;
  color: #3498db;
}

/* kalkulator end */

@media only screen and (max-width: 765px) {
  .calculator {
    flex-direction: column;
  }

  .conversion-arrow {
    transform: rotate(90deg);
  }
}
</style>
