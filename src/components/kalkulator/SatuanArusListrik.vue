<script setup>
import { ref, watch } from "vue";

const satuan = ref([
  {
    name: "Ampere (A)",
    value: "a",
    formula: { toA: (v) => v, fromA: (v) => v },
  },
  {
    name: "Milliampere (mA)",
    value: "ma",
    formula: { toA: (v) => v / 1000, fromA: (v) => v * 1000 },
  },
  {
    name: "Microampere (μA)",
    value: "ua",
    formula: { toA: (v) => v / 1000000, fromA: (v) => v * 1000000 },
  },
  {
    name: "Kiloampere (kA)",
    value: "ka",
    formula: { toA: (v) => v * 1000, fromA: (v) => v / 1000 },
  },
]);

const inputValue = ref(0);
const fromUnit = ref("a");
const toUnit = ref("ma");
const result = ref(0);

function convert() {
  const fromFormula = satuan.value.find(
    (u) => u.value === fromUnit.value
  ).formula;
  const toFormula = satuan.value.find((u) => u.value === toUnit.value).formula;

  // Konversi ke Ampere dulu, lalu ke satuan tujuan
  const inAmpere = fromFormula.toA(inputValue.value);
  result.value = toFormula.fromA(inAmpere);
}

// jalankan otomatis kalau input berubah
watch([inputValue, fromUnit, toUnit], convert);

// pertama kali hitung
convert();
</script>

<template>
  <div class="satuan-arus">
    <h1 style="text-align: center">Konversi Satuan Arus Listrik</h1>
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
        <h2>Pengertian Satuan Arus Listrik</h2>
        <p>
          Arus listrik adalah aliran muatan listrik melalui suatu konduktor.
          Satuan dasar arus listrik dalam Sistem Internasional (SI) adalah
          Ampere (A). Satuan lainnya merupakan kelipatan atau pecahan dari
          Ampere.
        </p>
      </div>
      <div class="cara">
        <h2>Cara Menggunakan Kalkulator</h2>
        <p>
          1. Masukkan nilai arus yang ingin dikonversi<br />
          2. Pilih satuan asal (dari)<br />
          3. Pilih satuan tujuan (ke)<br />
          4. Hasil konversi akan muncul secara otomatis
        </p>
      </div>
      <div class="rumus">
        <h2>Rumus Konversi</h2>
        <p>
          <strong>Ampere ke Milliampere:</strong> 1 A = 1000 mA<br />
          <strong>Milliampere ke Ampere:</strong> 1 mA = 0.001 A<br />
          <strong>Ampere ke Microampere:</strong> 1 A = 1.000.000 μA<br />
          <strong>Microampere ke Ampere:</strong> 1 μA = 0.000001 A<br />
          <strong>Ampere ke Kiloampere:</strong> 1 kA = 1000 A<br />
          <strong>Kiloampere ke Ampere:</strong> 1 A = 0.001 kA<br />
        </p>
      </div>
      <div class="conversion-table">
        <h3>Tabel Konversi Satuan Arus</h3>
        <table>
          <tr>
            <th>Satuan</th>
            <th>Dalam Ampere</th>
            <th>Dalam Milliampere</th>
            <th>Dalam Microampere</th>
          </tr>
          <tr>
            <td>1 Ampere</td>
            <td>1 A</td>
            <td>1000 mA</td>
            <td>1.000.000 μA</td>
          </tr>
          <tr>
            <td>1 Milliampere</td>
            <td>0.001 A</td>
            <td>1 mA</td>
            <td>1000 μA</td>
          </tr>
          <tr>
            <td>1 Microampere</td>
            <td>0.000001 A</td>
            <td>0.001 mA</td>
            <td>1 μA</td>
          </tr>
          <tr>
            <td>1 Kiloampere</td>
            <td>1000 A</td>
            <td>1.000.000 mA</td>
            <td>1.000.000.000 μA</td>
          </tr>
        </table>
      </div>
      <div class="contoh">
        <h2>Contoh Konversi</h2>
        <p>
          • 1 A = 1000 mA<br />
          • 500 mA = 0.5 A<br />
          • 0.002 A = 2000 μA<br />
          • 2500 μA = 2.5 mA = 0.0025 A<br />
          • 1.5 kA = 1500 A = 1.500.000 mA
        </p>
      </div>
      <div class="info">
        <h2>Informasi Tambahan</h2>
        <p>
          <strong>Ampere (A):</strong> Satuan dasar arus listrik dalam SI<br />
          <strong>Milliampere (mA):</strong> Digunakan untuk arus kecil seperti
          pada perangkat elektronik<br />
          <strong>Microampere (μA):</strong> Digunakan untuk arus sangat kecil
          seperti pada sensor<br />
          <strong>Kiloampere (kA):</strong> Digunakan untuk arus besar seperti
          pada sistem tenaga listrik
        </p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.satuan-arus {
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
