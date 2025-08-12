<script setup>
import { ref, watch } from "vue";

const satuan = ref([
  // Satuan SI
  {
    name: "Joule (J)",
    value: "j",
    formula: { toJ: (v) => v, fromJ: (v) => v },
    category: "si",
  },
  {
    name: "Kilojoule (kJ)",
    value: "kj",
    formula: { toJ: (v) => v * 1000, fromJ: (v) => v / 1000 },
    category: "si",
  },
  {
    name: "Megajoule (MJ)",
    value: "mj",
    formula: { toJ: (v) => v * 1000000, fromJ: (v) => v / 1000000 },
    category: "si",
  },
  // Satuan Kalori
  {
    name: "Kalori (cal)",
    value: "cal",
    formula: { toJ: (v) => v * 4.184, fromJ: (v) => v / 4.184 },
    category: "calorie",
  },
  {
    name: "Kilokalori (kcal)",
    value: "kcal",
    formula: { toJ: (v) => v * 4184, fromJ: (v) => v / 4184 },
    category: "calorie",
  },
  // Satuan Listrik
  {
    name: "Watt-hour (Wh)",
    value: "wh",
    formula: { toJ: (v) => v * 3600, fromJ: (v) => v / 3600 },
    category: "electric",
  },
  {
    name: "Kilowatt-hour (kWh)",
    value: "kwh",
    formula: { toJ: (v) => v * 3600000, fromJ: (v) => v / 3600000 },
    category: "electric",
  },
  // Satuan Imperial
  {
    name: "British Thermal Unit (BTU)",
    value: "btu",
    formula: { toJ: (v) => v * 1055.06, fromJ: (v) => v / 1055.06 },
    category: "imperial",
  },
  // Satuan Lainnya
  {
    name: "Elektronvolt (eV)",
    value: "ev",
    formula: { toJ: (v) => v * 1.60218e-19, fromJ: (v) => v / 1.60218e-19 },
    category: "other",
    note: "Digunakan dalam fisika partikel",
  },
  {
    name: "Erg (erg)",
    value: "erg",
    formula: { toJ: (v) => v * 1e-7, fromJ: (v) => v / 1e-7 },
    category: "other",
  },
]);

const inputValue = ref(0);
const fromUnit = ref("j");
const toUnit = ref("kj");
const result = ref(0);
const selectedCategory = ref("all");

function convert() {
  const fromFormula = satuan.value.find(
    (u) => u.value === fromUnit.value
  ).formula;
  const toFormula = satuan.value.find((u) => u.value === toUnit.value).formula;

  // Konversi ke Joule dulu, lalu ke satuan tujuan
  const inJoule = fromFormula.toJ(inputValue.value);
  result.value = toFormula.fromJ(inJoule);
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
  <div class="satuan-energi">
    <h1 style="text-align: center">Konversi Satuan Energi</h1>

    <!-- Filter Kategori -->
    <div class="category-filter">
      <label>Filter Satuan:</label>
      <select v-model="selectedCategory">
        <option value="all">Semua Satuan</option>
        <option value="si">SI</option>
        <option value="calorie">Kalori</option>
        <option value="electric">Listrik</option>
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
        <input type="number" :value="result.toFixed(10)" readonly />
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
        <h2>Pengertian Satuan Energi</h2>
        <p>
          Energi adalah besaran fisika yang menyatakan kemampuan untuk melakukan
          kerja. Satuan energi dapat dinyatakan dalam berbagai bentuk tergantung
          konteks penggunaannya. Dalam SI, satuan dasar energi adalah Joule (J),
          yang setara dengan kerja yang dilakukan oleh gaya 1 Newton sejauh 1
          meter.
        </p>
      </div>
      <div class="cara">
        <h2>Cara Menggunakan Kalkulator</h2>
        <p>
          1. Masukkan nilai energi<br />
          2. Pilih satuan asal (dari)<br />
          3. Pilih satuan tujuan (ke)<br />
          4. Hasil konversi akan muncul otomatis<br />
          5. Gunakan filter untuk menyaring jenis satuan
        </p>
      </div>
      <div class="rumus">
        <h2>Rumus Konversi Penting</h2>
        <p>
          <strong>1 J = 1 N·m = 1 W·s</strong><br />
          <strong>1 kJ = 1000 J</strong><br />
          <strong>1 cal = 4.184 J</strong><br />
          <strong>1 kcal = 4184 J</strong><br />
          <strong>1 Wh = 3600 J</strong><br />
          <strong>1 kWh = 3.6×10⁶ J</strong><br />
          <strong>1 BTU ≈ 1055.06 J</strong><br />
          <strong>1 eV ≈ 1.602×10⁻¹⁹ J</strong>
        </p>
      </div>
      <div class="conversion-table">
        <h3>Tabel Konversi Energi Umum</h3>
        <table>
          <tr>
            <th>Satuan</th>
            <th>Joule (J)</th>
            <th>Kalori (cal)</th>
            <th>Watt-hour (Wh)</th>
          </tr>
          <tr>
            <td>1 J</td>
            <td>1</td>
            <td>≈ 0.239</td>
            <td>≈ 0.000278</td>
          </tr>
          <tr>
            <td>1 cal</td>
            <td>4.184</td>
            <td>1</td>
            <td>≈ 0.00116</td>
          </tr>
          <tr>
            <td>1 Wh</td>
            <td>3600</td>
            <td>≈ 860.421</td>
            <td>1</td>
          </tr>
          <tr>
            <td>1 BTU</td>
            <td>≈ 1055.06</td>
            <td>≈ 252.164</td>
            <td>≈ 0.293071</td>
          </tr>
          <tr>
            <td>1 kWh</td>
            <td>3.6×10⁶</td>
            <td>≈ 860,421</td>
            <td>1000</td>
          </tr>
        </table>
      </div>
      <div class="contoh">
        <h2>Contoh Energi dalam Kehidupan</h2>
        <p>
          • Energi makanan: 1 kkal = 4184 J<br />
          • Listrik rumah: 1 kWh = 3.6 MJ<br />
          • Bola lampu 100W dalam 1 jam: 360 kJ<br />
          • Ledakan TNT 1 gram: ≈ 4184 J<br />
          • Energi ikatan kimia: beberapa eV
        </p>
      </div>
      <div class="info">
        <h2>Informasi Tambahan</h2>
        <p>
          <strong>Kalori makanan:</strong> Sebenarnya adalah kilokalori (1 Cal =
          1 kcal)<br />
          <strong>Fisika partikel:</strong> Menggunakan elektronvolt (eV) untuk
          energi kecil<br />
          <strong>Energi listrik:</strong> Biasanya diukur dalam kWh<br />
          <strong>1 joule</strong> adalah energi yang dibutuhkan untuk
          mengangkat apel kecil (102g) setinggi 1 meter
        </p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.satuan-energi {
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
