<script setup>
import { ref, watch } from "vue";

const satuan = ref([
  {
    name: "Candela (cd)",
    value: "cd",
    formula: { toCd: (v) => v, fromCd: (v) => v },
  },
  {
    name: "Lumen/steradian (lm/sr)",
    value: "lmsr",
    formula: { toCd: (v) => v, fromCd: (v) => v }, // 1 cd = 1 lm/sr
  },
  {
    name: "Kilocandela (kcd)",
    value: "kcd",
    formula: { toCd: (v) => v * 1000, fromCd: (v) => v / 1000 },
  },
  {
    name: "Millicandela (mcd)",
    value: "mcd",
    formula: { toCd: (v) => v / 1000, fromCd: (v) => v * 1000 },
  },
  {
    name: "Foot-candle (fc)",
    value: "fc",
    formula: { toCd: (v) => v * 10.764, fromCd: (v) => v / 10.764 },
  },
  {
    name: "Lux (lx)",
    value: "lx",
    formula: {
      toCd: (v) => v / (1 / 1), // Bergantung pada jarak, disederhanakan
      fromCd: (v) => v * (1 / 1),
    },
    note: "Konversi lux-candela bergantung pada jarak (1 lx = 1 cd/m²)",
  },
]);

const inputValue = ref(0);
const fromUnit = ref("cd");
const toUnit = ref("mcd");
const result = ref(0);
const showDistanceInput = ref(false);
const distance = ref(1); // dalam meter

function convert() {
  const fromFormula = satuan.value.find(
    (u) => u.value === fromUnit.value
  ).formula;
  const toFormula = satuan.value.find((u) => u.value === toUnit.value).formula;

  let inCandela = fromFormula.toCd(inputValue.value);

  // Penanganan khusus untuk lux yang bergantung jarak
  if (fromUnit.value === "lx" || toUnit.value === "lx") {
    inCandela = inputValue.value * Math.pow(distance.value, 2);
    if (toUnit.value === "lx") {
      result.value = inCandela / Math.pow(distance.value, 2);
      return;
    }
  }

  result.value = toFormula.fromCd(inCandela);
}

// jalankan otomatis kalau input berubah
watch([inputValue, fromUnit, toUnit, distance], convert);

// pertama kali hitung
convert();
</script>

<template>
  <div class="satuan-cahaya">
    <h1 style="text-align: center">Konversi Satuan Intensitas Cahaya</h1>

    <!-- Kalkulator Konversi -->
    <div class="calculator">
      <!-- input group -->
      <div class="input-group">
        <input type="number" v-model="inputValue" step="any" />
        <select
          v-model="fromUnit"
          @change="showDistanceInput = fromUnit === 'lx' || toUnit === 'lx'"
        >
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
        <select
          v-model="toUnit"
          @change="showDistanceInput = fromUnit === 'lx' || toUnit === 'lx'"
        >
          <option v-for="item in satuan" :value="item.value">
            {{ item.name }}
          </option>
        </select>
      </div>
    </div>

    <!-- Input jarak untuk konversi lux -->
    <div v-if="showDistanceInput" class="distance-input">
      <label>Jarak (meter):</label>
      <input
        type="number"
        v-model="distance"
        min="0.1"
        step="0.1"
        @input="convert"
      />
      <p class="note">Diperlukan untuk konversi lux (1 lx = 1 cd/m²)</p>
    </div>

    <!-- learn -->
    <div class="container-guide">
      <div class="pengertian">
        <h2>Pengertian Intensitas Cahaya</h2>
        <p>
          Intensitas cahaya adalah besaran yang mengukur kuat cahaya dalam arah
          tertentu per satuan sudut ruang. Satuan dasar intensitas cahaya dalam
          SI adalah candela (cd). Intensitas cahaya berbeda dengan fluks cahaya
          (lumen) dan iluminansi (lux).
        </p>
      </div>
      <div class="cara">
        <h2>Cara Menggunakan Kalkulator</h2>
        <p>
          1. Masukkan nilai intensitas cahaya<br />
          2. Pilih satuan asal (dari)<br />
          3. Pilih satuan tujuan (ke)<br />
          4. Jika melibatkan lux, tentukan jarak sumber cahaya<br />
          5. Hasil konversi akan muncul otomatis
        </p>
      </div>
      <div class="rumus">
        <h2>Rumus Konversi</h2>
        <p>
          <strong>1 Candela (cd):</strong> = 1 lumen/steradian (lm/sr)<br />
          <strong>1 Kilocandela (kcd):</strong> = 1000 cd<br />
          <strong>1 Millicandela (mcd):</strong> = 0.001 cd<br />
          <strong>1 Foot-candle (fc):</strong> ≈ 10.764 lux<br />
          <strong>Lux ke Candela:</strong> 1 lx = 1 cd·sr/m² (bergantung
          jarak)<br />
          <strong>Hubungan penting:</strong> 1 cd = 1 lm/sr
        </p>
      </div>
      <div class="conversion-table">
        <h3>Tabel Konversi Satuan Intensitas Cahaya</h3>
        <table>
          <tr>
            <th>Satuan</th>
            <th>Dalam Candela</th>
            <th>Dalam Millicandela</th>
            <th>Keterangan</th>
          </tr>
          <tr>
            <td>1 Candela</td>
            <td>1 cd</td>
            <td>1000 mcd</td>
            <td>Satuan dasar SI</td>
          </tr>
          <tr>
            <td>1 Kilocandela</td>
            <td>1000 cd</td>
            <td>1.000.000 mcd</td>
            <td>Untuk sumber cahaya kuat</td>
          </tr>
          <tr>
            <td>1 Millicandela</td>
            <td>0.001 cd</td>
            <td>1 mcd</td>
            <td>Untuk LED kecil</td>
          </tr>
          <tr>
            <td>1 Foot-candle</td>
            <td>≈ 1.0764 cd</td>
            <td>≈ 1076.4 mcd</td>
            <td>Satuan illuminansi</td>
          </tr>
        </table>
      </div>
      <div class="contoh">
        <h2>Contoh Konversi</h2>
        <p>
          • 1 cd = 1000 mcd<br />
          • 500 mcd = 0.5 cd<br />
          • 2 kcd = 2000 cd = 2.000.000 mcd<br />
          • 1 fc ≈ 10.764 lx (pada jarak 1m)<br />
          • LED 20 mcd = 0.02 cd
        </p>
      </div>
      <div class="info">
        <h2>Informasi Tambahan</h2>
        <p>
          <strong>Candela (cd):</strong> Satuan SI untuk intensitas cahaya<br />
          <strong>Lumen/steradian:</strong> Setara dengan candela<br />
          <strong>Millicandela:</strong> Umum untuk LED dan indikator kecil<br />
          <strong>Kilocandela:</strong> Untuk lampu sorot dan proyektor<br />
          <strong>Lux (lx):</strong> Iluminansi (1 lx = 1 lm/m²)<br />
          <strong>Hubungan:</strong> 1 cd = 1 lm/sr (pada sudut ruang 1
          steradian)
        </p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.satuan-cahaya {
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

.distance-input {
  margin: 15px auto;
  padding: 10px;
  background: #f0f0f0;
  border-radius: 5px;
  max-width: 300px;
  text-align: center;
}

.distance-input label {
  display: block;
  margin-bottom: 5px;
  font-weight: bold;
}

.distance-input input {
  padding: 8px;
  width: 100px;
  text-align: center;
}

.note {
  font-size: 0.8em;
  color: #666;
  margin-top: 5px;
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
  margin-bottom: 20px;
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
