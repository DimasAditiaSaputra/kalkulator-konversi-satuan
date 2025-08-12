<script setup>
import { ref, watch } from "vue";

const satuan = ref([
  // Metrik
  {
    name: "Kubik Meter (m³)",
    value: "m3",
    formula: { toM3: (v) => v, fromM3: (v) => v },
    category: "metric",
  },
  {
    name: "Liter (L)",
    value: "l",
    formula: { toM3: (v) => v / 1000, fromM3: (v) => v * 1000 },
    category: "metric",
  },
  {
    name: "Mililiter (mL)",
    value: "ml",
    formula: { toM3: (v) => v / 1000000, fromM3: (v) => v * 1000000 },
    category: "metric",
  },
  {
    name: "Kubik Centimeter (cm³)",
    value: "cm3",
    formula: { toM3: (v) => v / 1000000, fromM3: (v) => v * 1000000 },
    category: "metric",
  },
  // Imperial/US
  {
    name: "Gallon (gal)",
    value: "gal",
    formula: { toM3: (v) => v * 0.00378541, fromM3: (v) => v / 0.00378541 },
    category: "imperial",
  },
  {
    name: "Quart (qt)",
    value: "qt",
    formula: { toM3: (v) => v * 0.000946353, fromM3: (v) => v / 0.000946353 },
    category: "imperial",
  },
  {
    name: "Pint (pt)",
    value: "pt",
    formula: { toM3: (v) => v * 0.000473176, fromM3: (v) => v / 0.000473176 },
    category: "imperial",
  },
  {
    name: "Cup (cup)",
    value: "cup",
    formula: { toM3: (v) => v * 0.000236588, fromM3: (v) => v / 0.000236588 },
    category: "imperial",
  },
  {
    name: "Fluid Ounce (fl oz)",
    value: "floz",
    formula: { toM3: (v) => v * 0.0000295735, fromM3: (v) => v / 0.0000295735 },
    category: "imperial",
  },
  // Lainnya
  {
    name: "Barrel (bbl)",
    value: "bbl",
    formula: { toM3: (v) => v * 0.158987, fromM3: (v) => v / 0.158987 },
    category: "other",
  },
  {
    name: "Teaspoon (tsp)",
    value: "tsp",
    formula: {
      toM3: (v) => v * 0.00000492892,
      fromM3: (v) => v / 0.00000492892,
    },
    category: "imperial",
  },
  {
    name: "Tablespoon (tbsp)",
    value: "tbsp",
    formula: { toM3: (v) => v * 0.0000147868, fromM3: (v) => v / 0.0000147868 },
    category: "imperial",
  },
]);

const inputValue = ref(0);
const fromUnit = ref("l");
const toUnit = ref("ml");
const result = ref(0);
const selectedCategory = ref("all");

function convert() {
  const fromFormula = satuan.value.find(
    (u) => u.value === fromUnit.value
  ).formula;
  const toFormula = satuan.value.find((u) => u.value === toUnit.value).formula;

  // Konversi ke meter kubik dulu, lalu ke satuan tujuan
  const inM3 = fromFormula.toM3(inputValue.value);
  result.value = toFormula.fromM3(inM3);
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
  <div class="satuan-volume">
    <h1 style="text-align: center">Konversi Satuan Volume</h1>

    <!-- Filter Kategori -->
    <div class="category-filter">
      <label>Filter Satuan:</label>
      <select v-model="selectedCategory">
        <option value="all">Semua Satuan</option>
        <option value="metric">Metrik</option>
        <option value="imperial">Imperial/US</option>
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
        <h2>Pengertian Satuan Volume</h2>
        <p>
          Volume adalah besaran yang menyatakan ruang tiga dimensi yang
          ditempati suatu zat. Satuan volume dapat bervariasi tergantung sistem
          pengukuran yang digunakan (metrik atau imperial). Dalam sistem metrik,
          satuan dasar volume adalah meter kubik (m³), sedangkan dalam kehidupan
          sehari-hari lebih sering digunakan liter (L).
        </p>
      </div>
      <div class="cara">
        <h2>Cara Menggunakan Kalkulator</h2>
        <p>
          1. Masukkan nilai volume yang ingin dikonversi<br />
          2. Pilih satuan asal (dari)<br />
          3. Pilih satuan tujuan (ke)<br />
          4. Hasil konversi akan muncul secara otomatis<br />
          5. Gunakan filter untuk menyaring jenis satuan
        </p>
      </div>
      <div class="rumus">
        <h2>Rumus Konversi Penting</h2>
        <p>
          <strong>1 m³ = 1000 L</strong><br />
          <strong>1 L = 1000 mL = 1000 cm³</strong><br />
          <strong>1 gal (US) ≈ 3.78541 L</strong><br />
          <strong>1 gal (UK) ≈ 4.54609 L</strong><br />
          <strong>1 bbl (minyak) = 42 gal ≈ 158.987 L</strong><br />
          <strong>1 cup = 16 tbsp = 48 tsp</strong>
        </p>
      </div>
      <div class="conversion-table">
        <h3>Tabel Konversi Volume Umum</h3>
        <table>
          <tr>
            <th>Satuan</th>
            <th>Dalam Liter</th>
            <th>Dalam Gallon (US)</th>
            <th>Dalam mL</th>
          </tr>
          <tr>
            <td>1 Liter</td>
            <td>1 L</td>
            <td>≈ 0.264 gal</td>
            <td>1000 mL</td>
          </tr>
          <tr>
            <td>1 Gallon (US)</td>
            <td>≈ 3.785 L</td>
            <td>1 gal</td>
            <td>≈ 3785 mL</td>
          </tr>
          <tr>
            <td>1 Quart (US)</td>
            <td>≈ 0.946 L</td>
            <td>0.25 gal</td>
            <td>≈ 946 mL</td>
          </tr>
          <tr>
            <td>1 Pint (US)</td>
            <td>≈ 0.473 L</td>
            <td>0.125 gal</td>
            <td>≈ 473 mL</td>
          </tr>
          <tr>
            <td>1 Cup (US)</td>
            <td>≈ 0.237 L</td>
            <td>0.0625 gal</td>
            <td>≈ 237 mL</td>
          </tr>
          <tr>
            <td>1 Fluid Ounce (US)</td>
            <td>≈ 0.0296 L</td>
            <td>0.0078125 gal</td>
            <td>≈ 29.6 mL</td>
          </tr>
        </table>
      </div>
      <div class="contoh">
        <h2>Contoh Konversi Praktis</h2>
        <p>
          • 1 L susu = 1000 mL = 4 cup (≈)<br />
          • 1 galon air = 3.785 L<br />
          • 1 sendok makan = 15 mL (≈)<br />
          • 1 sendok teh = 5 mL (≈)<br />
          • 1 barel minyak = 158.987 L<br />
          • 1 m³ air = 1000 L
        </p>
      </div>
      <div class="info">
        <h2>Informasi Tambahan</h2>
        <p>
          <strong>Perbedaan US-UK:</strong> Gallon US (3.785 L) berbeda dengan
          gallon UK (4.546 L)<br />
          <strong>Dalam memasak:</strong> 1 cup = 240 mL (standar metrik), tapi
          di AS 1 cup = 236.588 mL<br />
          <strong>Kesetaraan:</strong> 1 cm³ = 1 mL = 1 cc<br />
          <strong>Untuk bahan berbeda:</strong> Konversi volume-berat bergantung
          pada massa jenis zat
        </p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.satuan-volume {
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
