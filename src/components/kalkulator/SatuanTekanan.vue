<script setup>
import { ref, watch } from "vue";

const satuan = ref([
  // Satuan SI
  {
    name: "Pascal (Pa)",
    value: "pa",
    formula: { toPa: (v) => v, fromPa: (v) => v },
    category: "si",
  },
  {
    name: "Kilopascal (kPa)",
    value: "kpa",
    formula: { toPa: (v) => v * 1000, fromPa: (v) => v / 1000 },
    category: "si",
  },
  {
    name: "Megapascal (MPa)",
    value: "mpa",
    formula: { toPa: (v) => v * 1000000, fromPa: (v) => v / 1000000 },
    category: "si",
  },
  // Satuan Metrik
  {
    name: "Bar (bar)",
    value: "bar",
    formula: { toPa: (v) => v * 100000, fromPa: (v) => v / 100000 },
    category: "metric",
  },
  {
    name: "Milibar (mbar)",
    value: "mbar",
    formula: { toPa: (v) => v * 100, fromPa: (v) => v / 100 },
    category: "metric",
  },
  // Satuan Imperial
  {
    name: "Pound/sq.in (psi)",
    value: "psi",
    formula: { toPa: (v) => v * 6894.76, fromPa: (v) => v / 6894.76 },
    category: "imperial",
  },
  {
    name: "Atmosfer (atm)",
    value: "atm",
    formula: { toPa: (v) => v * 101325, fromPa: (v) => v / 101325 },
    category: "other",
  },
  {
    name: "Torr (mmHg)",
    value: "torr",
    formula: { toPa: (v) => v * 133.322, fromPa: (v) => v / 133.322 },
    category: "other",
  },
  {
    name: "Inch Mercury (inHg)",
    value: "inhg",
    formula: { toPa: (v) => v * 3386.39, fromPa: (v) => v / 3386.39 },
    category: "imperial",
  },
]);

const inputValue = ref(0);
const fromUnit = ref("pa");
const toUnit = ref("kpa");
const result = ref(0);
const selectedCategory = ref("all");

function convert() {
  const fromFormula = satuan.value.find(
    (u) => u.value === fromUnit.value
  ).formula;
  const toFormula = satuan.value.find((u) => u.value === toUnit.value).formula;

  // Konversi ke Pascal dulu, lalu ke satuan tujuan
  const inPascal = fromFormula.toPa(inputValue.value);
  result.value = toFormula.fromPa(inPascal);
}

// Filter satuan berdasarkan kategori
const filteredUnits = () => {
  if (selectedCategory.value === "all") return satuan.value;
  return satuan.value.filter((u) => u.category === selectedCategory.value);
};

// jalankan otomatis kalau input berubah
watch([inputValue, fromUnit, toUnit], convert);

// pertama kali hitung
convert();
</script>

<template>
  <div class="satuan-tekanan">
    <h1 style="text-align: center">Konversi Satuan Tekanan</h1>

    <!-- Filter Kategori -->
    <div class="category-filter">
      <label>Filter Satuan:</label>
      <select v-model="selectedCategory">
        <option value="all">Semua Satuan</option>
        <option value="si">SI</option>
        <option value="metric">Metrik</option>
        <option value="imperial">Imperial</option>
        <option value="other">Lainnya</option>
      </select>
    </div>

    <!-- Kalkulator Konversi -->
    <div class="calculator">
      <!-- input group -->
      <div class="input-group">
        <input type="number" v-model="inputValue" step="any" />
        <select v-model="fromUnit">
          <option v-for="item in filteredUnits()" :value="item.value">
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
          <option v-for="item in filteredUnits()" :value="item.value">
            {{ item.name }}
          </option>
        </select>
      </div>
    </div>

    <!-- learn -->
    <div class="container-guide">
      <div class="pengertian">
        <h2>Pengertian Satuan Tekanan</h2>
        <p>
          Tekanan adalah besaran yang menyatakan gaya per satuan luas. Satuan
          tekanan dapat dinyatakan dalam berbagai sistem pengukuran. Dalam SI,
          satuan dasar tekanan adalah Pascal (Pa), yang setara dengan 1 Newton
          per meter persegi (N/m²).
        </p>
      </div>
      <div class="cara">
        <h2>Cara Menggunakan Kalkulator</h2>
        <p>
          1. Masukkan nilai tekanan<br />
          2. Pilih satuan asal (dari)<br />
          3. Pilih satuan tujuan (ke)<br />
          4. Hasil konversi akan muncul otomatis<br />
          5. Gunakan filter untuk menyaring jenis satuan
        </p>
      </div>
      <div class="rumus">
        <h2>Rumus Konversi Penting</h2>
        <p>
          <strong>1 Pa = 1 N/m²</strong><br />
          <strong>1 kPa = 1000 Pa</strong><br />
          <strong>1 bar = 100 kPa = 100.000 Pa</strong><br />
          <strong>1 atm = 101.325 Pa</strong><br />
          <strong>1 psi ≈ 6894.76 Pa</strong><br />
          <strong>1 mmHg (Torr) ≈ 133.322 Pa</strong>
        </p>
      </div>
      <div class="conversion-table">
        <h3>Tabel Konversi Tekanan Umum</h3>
        <table>
          <tr>
            <th>Satuan</th>
            <th>Pascal (Pa)</th>
            <th>Bar (bar)</th>
            <th>psi</th>
          </tr>
          <tr>
            <td>1 Pa</td>
            <td>1</td>
            <td>0.00001</td>
            <td>≈ 0.000145</td>
          </tr>
          <tr>
            <td>1 kPa</td>
            <td>1000</td>
            <td>0.01</td>
            <td>≈ 0.145</td>
          </tr>
          <tr>
            <td>1 bar</td>
            <td>100,000</td>
            <td>1</td>
            <td>≈ 14.5038</td>
          </tr>
          <tr>
            <td>1 psi</td>
            <td>≈ 6894.76</td>
            <td>≈ 0.068948</td>
            <td>1</td>
          </tr>
          <tr>
            <td>1 atm</td>
            <td>101,325</td>
            <td>1.01325</td>
            <td>≈ 14.6959</td>
          </tr>
        </table>
      </div>
      <div class="contoh">
        <h2>Contoh Tekanan dalam Kehidupan</h2>
        <p>
          • Tekanan atmosfer standar: 1 atm = 101.325 kPa<br />
          • Tekanan ban mobil: 32-35 psi (≈ 220-241 kPa)<br />
          • Tekanan darah normal: 120/80 mmHg<br />
          • Tekanan dalam tangki scuba: 200 bar<br />
          • Tekanan di palung Mariana: ≈ 1086 bar
        </p>
      </div>
      <div class="info">
        <h2>Informasi Tambahan</h2>
        <p>
          <strong>Satuan tekanan udara:</strong> Biasanya diukur dalam atm, bar,
          atau psi<br />
          <strong>Satuan tekanan cairan:</strong> Sering menggunakan mmHg (Torr)
          atau cmH₂O<br />
          <strong>Satuan vakum:</strong> Sering diukur dalam mbar atau Torr<br />
          <strong>1 Torr</strong> dinamai untuk menghormati Evangelista
          Torricelli, penemu barometer
        </p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.satuan-tekanan {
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

.category-filter {
  margin: 0 auto 20px;
  text-align: center;
  padding: 10px;
  background: #f0f0f0;
  border-radius: 5px;
  max-width: 300px;
}

.category-filter label {
  margin-right: 10px;
  font-weight: bold;
}

.category-filter select {
  padding: 5px;
  border-radius: 4px;
  border: 1px solid #ddd;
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
