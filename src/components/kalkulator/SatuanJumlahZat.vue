<script setup>
import { ref, watch } from "vue";

const satuan = ref([
  {
    name: "Mol (mol)",
    value: "mol",
    formula: { toMol: (v) => v, fromMol: (v) => v },
  },
  {
    name: "Kilomol (kmol)",
    value: "kmol",
    formula: { toMol: (v) => v * 1000, fromMol: (v) => v / 1000 },
  },
  {
    name: "Millimol (mmol)",
    value: "mmol",
    formula: { toMol: (v) => v / 1000, fromMol: (v) => v * 1000 },
  },
  {
    name: "Mikromol (μmol)",
    value: "umol",
    formula: { toMol: (v) => v / 1000000, fromMol: (v) => v * 1000000 },
  },
  {
    name: "Nanomol (nmol)",
    value: "nmol",
    formula: { toMol: (v) => v / 1000000000, fromMol: (v) => v * 1000000000 },
  },
  {
    name: "Partikel (satuan)",
    value: "partikel",
    formula: {
      toMol: (v) => v / 6.02214076e23,
      fromMol: (v) => v * 6.02214076e23,
    },
  },
]);

const inputValue = ref(0);
const fromUnit = ref("mol");
const toUnit = ref("mmol");
const result = ref(0);

function convert() {
  const fromFormula = satuan.value.find(
    (u) => u.value === fromUnit.value
  ).formula;
  const toFormula = satuan.value.find((u) => u.value === toUnit.value).formula;

  // Konversi ke mol dulu, lalu ke satuan tujuan
  const inMol = fromFormula.toMol(inputValue.value);
  result.value = toFormula.fromMol(inMol);
}

// jalankan otomatis kalau input berubah
watch([inputValue, fromUnit, toUnit], convert);

// pertama kali hitung
convert();
</script>

<template>
  <div class="satuan-jumlah-zat">
    <h1 style="text-align: center">Konversi Satuan Jumlah Zat</h1>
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
        <input type="number" :value="result.toFixed(10)" readonly />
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
        <h2>Pengertian Satuan Jumlah Zat</h2>
        <p>
          Jumlah zat adalah besaran yang mengukur jumlah entitas elementer
          (atom, molekul, ion, elektron, atau partikel lainnya). Satuan dasar
          jumlah zat dalam Sistem Internasional (SI) adalah mol. 1 mol setara
          dengan 6.02214076 × 10²³ partikel (bilangan Avogadro).
        </p>
      </div>
      <div class="cara">
        <h2>Cara Menggunakan Kalkulator</h2>
        <p>
          1. Masukkan nilai jumlah zat yang ingin dikonversi<br />
          2. Pilih satuan asal (dari)<br />
          3. Pilih satuan tujuan (ke)<br />
          4. Hasil konversi akan muncul secara otomatis
        </p>
      </div>
      <div class="rumus">
        <h2>Rumus Konversi</h2>
        <p>
          <strong>Mol ke Kilomol:</strong> 1 kmol = 1000 mol<br />
          <strong>Mol ke Millimol:</strong> 1 mol = 1000 mmol<br />
          <strong>Mol ke Mikromol:</strong> 1 mol = 1.000.000 μmol<br />
          <strong>Mol ke Nanomol:</strong> 1 mol = 1.000.000.000 nmol<br />
          <strong>Mol ke Partikel:</strong> 1 mol = 6.02214076 × 10²³
          partikel<br />
          <strong>Partikel ke Mol:</strong> 1 partikel ≈ 1.660539 × 10⁻²⁴ mol<br />
        </p>
      </div>
      <div class="conversion-table">
        <h3>Tabel Konversi Satuan Jumlah Zat</h3>
        <table>
          <tr>
            <th>Satuan</th>
            <th>Dalam Mol</th>
            <th>Dalam Millimol</th>
            <th>Dalam Partikel</th>
          </tr>
          <tr>
            <td>1 Mol</td>
            <td>1 mol</td>
            <td>1000 mmol</td>
            <td>6.022 × 10²³</td>
          </tr>
          <tr>
            <td>1 Kilomol</td>
            <td>1000 mol</td>
            <td>1.000.000 mmol</td>
            <td>6.022 × 10²⁶</td>
          </tr>
          <tr>
            <td>1 Millimol</td>
            <td>0.001 mol</td>
            <td>1 mmol</td>
            <td>6.022 × 10²⁰</td>
          </tr>
          <tr>
            <td>1 Mikromol</td>
            <td>0.000001 mol</td>
            <td>0.001 mmol</td>
            <td>6.022 × 10¹⁷</td>
          </tr>
          <tr>
            <td>1 Nanomol</td>
            <td>10⁻⁹ mol</td>
            <td>10⁻⁶ mmol</td>
            <td>6.022 × 10¹⁴</td>
          </tr>
        </table>
      </div>
      <div class="contoh">
        <h2>Contoh Konversi</h2>
        <p>
          • 1 mol = 6.022 × 10²³ partikel<br />
          • 0.5 mol = 500 mmol<br />
          • 2 kmol = 2000 mol = 1.204 × 10²⁷ partikel<br />
          • 1 mmol = 6.022 × 10²⁰ partikel<br />
          • 1 × 10²² partikel ≈ 0.0166 mol
        </p>
      </div>
      <div class="info">
        <h2>Informasi Tambahan</h2>
        <p>
          <strong>Mol:</strong> Satuan dasar SI untuk jumlah zat<br />
          <strong>Kilomol:</strong> Digunakan untuk jumlah zat dalam skala
          besar<br />
          <strong>Millimol:</strong> Umum digunakan dalam kimia analitik<br />
          <strong>Mikromol/Nanomol:</strong> Digunakan untuk konsentrasi
          rendah<br />
          <strong>Partikel:</strong> Satuan individual (atom, molekul, ion)<br />
          <strong>Bilangan Avogadro (N<sub>A</sub>):</strong> 6.02214076 × 10²³
          mol⁻¹
        </p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.satuan-jumlah-zat {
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
