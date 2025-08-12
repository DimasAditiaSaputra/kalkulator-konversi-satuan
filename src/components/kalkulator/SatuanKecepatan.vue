<script setup>
import { ref, watch } from "vue";

const satuan = ref([
  // Metrik
  {
    name: "Meter/detik (m/s)",
    value: "mps",
    formula: { toMps: (v) => v, fromMps: (v) => v },
    category: "metric"
  },
  {
    name: "Kilometer/jam (km/h)",
    value: "kmh",
    formula: { toMps: (v) => v / 3.6, fromMps: (v) => v * 3.6 },
    category: "metric"
  },
  // Imperial
  {
    name: "Mil/jam (mph)",
    value: "mph",
    formula: { toMps: (v) => v * 0.44704, fromMps: (v) => v / 0.44704 },
    category: "imperial"
  },
  {
    name: "Kaki/detik (ft/s)",
    value: "fts",
    formula: { toMps: (v) => v * 0.3048, fromMps: (v) => v / 0.3048 },
    category: "imperial"
  },
  // Lainnya
  {
    name: "Knot (kt)",
    value: "knot",
    formula: { toMps: (v) => v * 0.514444, fromMps: (v) => v / 0.514444 },
    category: "other"
  },
  {
    name: "Mach (di udara)",
    value: "mach",
    formula: { toMps: (v) => v * 343, fromMps: (v) => v / 343 },
    category: "other",
    note: "Berdasarkan kecepatan suara di udara (343 m/s)"
  },
  {
    name: "Kecepatan Cahaya (c)",
    value: "c",
    formula: { toMps: (v) => v * 299792458, fromMps: (v) => v / 299792458 },
    category: "other"
  }
]);

const inputValue = ref(0);
const fromUnit = ref("kmh");
const toUnit = ref("mph");
const result = ref(0);
const selectedCategory = ref("all");

function convert() {
  const fromFormula = satuan.value.find(
    (u) => u.value === fromUnit.value
  ).formula;
  const toFormula = satuan.value.find((u) => u.value === toUnit.value).formula;

  // Konversi ke m/s dulu, lalu ke satuan tujuan
  const inMps = fromFormula.toMps(inputValue.value);
  result.value = toFormula.fromMps(inMps);
}

// Filter satuan berdasarkan kategori
const filteredUnits = () => {
  if (selectedCategory.value === "all") return satuan.value;
  return satuan.value.filter(u => u.category === selectedCategory.value);
};

// jalankan otomatis kalau input berubah
watch([inputValue, fromUnit, toUnit], convert);

// pertama kali hitung
convert();
</script>

<template>
  <div class="satuan-kecepatan">
    <h1 style="text-align: center">Konversi Satuan Kecepatan</h1>
    
    <!-- Filter Kategori -->
    <div class="category-filter">
      <label>Filter Satuan:</label>
      <select v-model="selectedCategory">
        <option value="all">Semua Satuan</option>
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
        <h2>Pengertian Satuan Kecepatan</h2>
        <p>
          Kecepatan adalah besaran yang menyatakan jarak tempuh per satuan waktu. 
          Satuan kecepatan dapat dinyatakan dalam berbagai sistem pengukuran. 
          Dalam SI, satuan dasar kecepatan adalah meter per detik (m/s), 
          tetapi dalam kehidupan sehari-hari lebih sering digunakan kilometer per jam (km/h).
        </p>
      </div>
      <div class="cara">
        <h2>Cara Menggunakan Kalkulator</h2>
        <p>
          1. Masukkan nilai kecepatan<br />
          2. Pilih satuan asal (dari)<br />
          3. Pilih satuan tujuan (ke)<br />
          4. Hasil konversi akan muncul otomatis<br />
          5. Gunakan filter untuk menyaring jenis satuan
        </p>
      </div>
      <div class="rumus">
        <h2>Rumus Konversi Penting</h2>
        <p>
          <strong>1 m/s = 3.6 km/h</strong><br />
          <strong>1 km/h ≈ 0.621371 mph</strong><br />
          <strong>1 mph ≈ 1.60934 km/h</strong><br />
          <strong>1 knot ≈ 1.852 km/h</strong><br />
          <strong>1 Mach ≈ 1235 km/h (di udara)</strong><br />
          <strong>1 c ≈ 1.079.252.848,8 km/h</strong>
        </p>
      </div>
      <div class="conversion-table">
        <h3>Tabel Konversi Kecepatan Umum</h3>
        <table>
          <tr>
            <th>Satuan</th>
            <th>km/h</th>
            <th>mph</th>
            <th>m/s</th>
          </tr>
          <tr>
            <td>1 km/h</td>
            <td>1</td>
            <td>≈ 0.621</td>
            <td>≈ 0.278</td>
          </tr>
          <tr>
            <td>1 mph</td>
            <td>≈ 1.609</td>
            <td>1</td>
            <td>≈ 0.447</td>
          </tr>
          <tr>
            <td>1 m/s</td>
            <td>3.6</td>
            <td>≈ 2.237</td>
            <td>1</td>
          </tr>
          <tr>
            <td>1 knot</td>
            <td>≈ 1.852</td>
            <td>≈ 1.151</td>
            <td>≈ 0.514</td>
          </tr>
          <tr>
            <td>1 Mach</td>
            <td>≈ 1235</td>
            <td>≈ 767</td>
            <td>343</td>
          </tr>
        </table>
      </div>
      <div class="contoh">
        <h2>Contoh Konversi Praktis</h2>
        <p>
          • Kecepatan jalan manusia: 5 km/h ≈ 3.1 mph<br />
          • Batas kecepatan jalan tol: 100 km/h ≈ 62 mph<br />
          • Kecepatan suara: 1 Mach ≈ 1235 km/h<br />
          • Kecepatan pesawat komersial: 900 km/h ≈ 559 mph ≈ 0.73 Mach<br />
          • Kecepatan cahaya: 1 c ≈ 1.08 miliar km/h
        </p>
      </div>
      <div class="info">
        <h2>Informasi Tambahan</h2>
        <p>
          <strong>Kecepatan di transportasi:</strong> 
          - Mobil: 0-100 km/h (0-62 mph)<br />
          - Kereta cepat: 300+ km/h (186+ mph)<br />
          - Pesawat jet: 900-1000 km/h (559-621 mph)<br /><br />
          
          <strong>Fakta menarik:</strong><br />
          • 1 knot = 1 mil laut/jam = 1.852 km/h<br />
          • Kecepatan Mach bervariasi tergantung medium (udara, air)<br />
          • Kecepatan cahaya adalah konstanta fisika tercepat (299.792.458 m/s)
        </p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.satuan-kecepatan {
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