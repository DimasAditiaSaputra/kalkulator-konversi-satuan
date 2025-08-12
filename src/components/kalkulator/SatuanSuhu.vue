<script setup>
import { ref, watch } from "vue";

const satuan = ref([
  {
    name: "Celsius (°C)",
    value: "c",
    formula: { toC: (v) => v, fromC: (v) => v },
  },
  {
    name: "Fahrenheit (°F)",
    value: "f",
    formula: { toC: (v) => ((v - 32) * 5) / 9, fromC: (v) => (v * 9) / 5 + 32 },
  },
  {
    name: "Kelvin (K)",
    value: "k",
    formula: { toC: (v) => v - 273.15, fromC: (v) => v + 273.15 },
  },
  {
    name: "Reaumur (°Ré)",
    value: "r",
    formula: { toC: (v) => (v * 5) / 4, fromC: (v) => (v * 4) / 5 },
  },
]);

const inputValue = ref(0);
const fromUnit = ref("c");
const toUnit = ref("f");
const result = ref(32);

function convert() {
  const fromFormula = satuan.value.find(
    (u) => u.value === fromUnit.value
  ).formula;
  const toFormula = satuan.value.find((u) => u.value === toUnit.value).formula;

  // Konversi ke Celsius dulu, lalu ke satuan tujuan
  const inCelsius = fromFormula.toC(inputValue.value);
  result.value = toFormula.fromC(inCelsius);
}

// jalankan otomatis kalau input berubah
watch([inputValue, fromUnit, toUnit], convert);

// pertama kali hitung
convert();
</script>

<template>
  <div class="satuan-suhu">
    <h1 style="text-align: center">Konversi Satuan Suhu</h1>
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
        <input type="number" :value="result.toFixed(2)" readonly />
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
        <h2>Pengertian Satuan Suhu</h2>
        <p>
          Suhu adalah besaran yang menyatakan derajat panas atau dingin suatu
          benda. Berbeda dengan satuan panjang, konversi satuan suhu tidak
          berbasis 10 karena menggunakan skala yang berbeda dengan titik
          referensi yang berbeda pula.
        </p>
      </div>
      <div class="cara">
        <h2>Cara Menggunakan Kalkulator</h2>
        <p>
          1. Masukkan nilai suhu yang ingin dikonversi<br />
          2. Pilih satuan asal (dari)<br />
          3. Pilih satuan tujuan (ke)<br />
          4. Hasil konversi akan muncul secara otomatis
        </p>
      </div>
      <div class="rumus">
        <h2>Rumus Konversi</h2>
        <p>
          <strong>Celsius ke Fahrenheit:</strong> °F = (°C × 9/5) + 32<br />
          <strong>Fahrenheit ke Celsius:</strong> °C = (°F - 32) × 5/9<br />
          <strong>Celsius ke Kelvin:</strong> K = °C + 273.15<br />
          <strong>Kelvin ke Celsius:</strong> °C = K - 273.15<br />
          <strong>Celsius ke Reaumur:</strong> °Ré = °C × 4/5<br />
          <strong>Reaumur ke Celsius:</strong> °C = °Ré × 5/4
        </p>
      </div>
      <div class="conversion-table">
        <h3>Titik Referensi Satuan Suhu</h3>
        <table>
          <tr>
            <th>Skala</th>
            <th>Titik Beku Air</th>
            <th>Titik Didih Air</th>
            <th>Perbandingan Skala</th>
          </tr>
          <tr>
            <td>Celsius (°C)</td>
            <td>0 °C</td>
            <td>100 °C</td>
            <td>100 bagian</td>
          </tr>
          <tr>
            <td>Fahrenheit (°F)</td>
            <td>32 °F</td>
            <td>212 °F</td>
            <td>180 bagian</td>
          </tr>
          <tr>
            <td>Kelvin (K)</td>
            <td>273.15 K</td>
            <td>373.15 K</td>
            <td>100 bagian</td>
          </tr>
          <tr>
            <td>Reaumur (°Ré)</td>
            <td>0 °Ré</td>
            <td>80 °Ré</td>
            <td>80 bagian</td>
          </tr>
        </table>
      </div>
      <div class="contoh">
        <h2>Contoh Konversi</h2>
        <p>
          • 0 °C = 32 °F (titik beku air)<br />
          • 100 °C = 212 °F (titik didih air)<br />
          • 0 K = -273.15 °C (nol absolut)<br />
          • 25 °C = 77 °F = 298.15 K = 20 °Ré
        </p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.satuan-suhu {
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
