<script setup>
import { ref, watch } from "vue";

const satuan = ref([
  { name: "kilometer (km)", value: "km", factor: 1000 },
  { name: "hektometer (hm)", value: "hm", factor: 100 },
  { name: "dekameter (dam)", value: "dam", factor: 10 },
  { name: "meter (m)", value: "m", factor: 1 },
  { name: "desimeter (dm)", value: "dm", factor: 0.1 },
  { name: "centimeter (cm)", value: "cm", factor: 0.01 },
  { name: "milimeter (mm)", value: "mm", factor: 0.001 },
]);

const inputValue = ref(1);
const fromUnit = ref("m");
const toUnit = ref("km");
const result = ref(0);

function convert() {
  const fromFactor = satuan.value.find(
    (u) => u.value === fromUnit.value
  ).factor;
  const toFactor = satuan.value.find((u) => u.value === toUnit.value).factor;
  const inMeters = inputValue.value * fromFactor;
  result.value = inMeters / toFactor;
}

// jalankan otomatis kalau input berubah
watch([inputValue, fromUnit, toUnit], convert);

// pertama kali hitung
convert();
</script>

<template>
  <div class="satuan-panjang">
    <h1 style="text-align: center">Konversi Satuan Panjang</h1>
    <!-- Kalkulator Konversi -->
    <div class="calculator">
      <!-- input group -->
      <div class="input-group">
        <input type="number" v-model="inputValue" min="0" step="any" />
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
        <input type="number" :value="result" readonly />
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
        <h2>pengertian Satuan Panjang</h2>
        <p>
          Satuan panjang adalah besaran untuk mengukur jarak antara dua titik.
          Dalam sistem matrik, satuan dasar panjang adalah meter (m). Konversi
          satuan panjang dalam sistem metrik bersifat desimal (berbasis 10)
        </p>
      </div>
      <div class="cara">
        <h2>Cara Menggunakan Kalkulator</h2>
        <p>
          1. Masukkan nilai yang ingin dikonversi<br />
          2. Pilih satuan asal (dari)<br />
          3. Pilih satuan tujuan (ke)<br />
          4. Hasil konversi akan muncul secara otomatis
        </p>
      </div>
      <div class="rumus">
        <h2>Rumus Konversi</h2>
        <p>
          Konversi satuan panjang dalam sistem metrik mengikuti pola:<br />
          <strong
            >Nilai tujuan = (Nilai asal × Faktor asal) ÷ Faktor tujuan</strong
          >
        </p>
      </div>
      <div class="conversion-table">
        <h3>Tabel Konversi Satuan Panjang</h3>
        <table>
          <tr>
            <th>Satuan</th>
            <th>Dalam Meter</th>
            <th>Konversi Turun (×10)</th>
            <th>Konversi Naik (÷10)</th>
          </tr>
          <tr v-for="unit in satuan">
            <td>{{ unit.name }}</td>
            <td>{{ unit.factor }} m</td>
            <td>
              1 {{ unit.value }} = 10
              {{
                satuan[satuan.findIndex((u) => u.value === unit.value) + 1]
                  ?.value || "-"
              }}
            </td>
            <td>
              1 {{ unit.value }} = 0.1
              {{
                satuan[satuan.findIndex((u) => u.value === unit.value) - 1]
                  ?.value || "-"
              }}
            </td>
          </tr>
        </table>
      </div>
      <div class="contoh">
        <h2>Contoh Konversi</h2>
        <p>
          • 1 km = 1000 m (turun 3 tingkat, ×10 ×10 ×10)<br />
          • 1 cm = 0.01 m (naik 2 tingkat, ÷10 ÷10)<br />
          • 1 hm = 100 m (turun 2 tingkat, ×10 ×10)
        </p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.satuan-panjang {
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
