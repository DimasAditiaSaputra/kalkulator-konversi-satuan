<script setup>
import { ref, watch } from "vue";

const satuanBerat = ref([
  { name: "kilogram (kg)", value: "kg", factor: 1 },
  { name: "hektogram (hg)", value: "hg", factor: 0.1 },
  { name: "dekagram (dag)", value: "dag", factor: 0.01 },
  { name: "gram (g)", value: "g", factor: 0.001 },
  { name: "desigram (dg)", value: "dg", factor: 0.0001 },
  { name: "centigram (cg)", value: "cg", factor: 0.00001 },
  { name: "miligram (mg)", value: "mg", factor: 0.000001 },
]);

const inputValue = ref(1);
const fromUnit = ref("kg");
const toUnit = ref("g");
const result = ref(0);

function convert() {
  const fromFactor = satuanBerat.value.find(
    (u) => u.value === fromUnit.value
  ).factor;
  const toFactor = satuanBerat.value.find(
    (u) => u.value === toUnit.value
  ).factor;
  const inKilogram = inputValue.value * fromFactor;
  result.value = inKilogram / toFactor;
}

// jalankan otomatis kalau input berubah
watch([inputValue, fromUnit, toUnit], convert);

// pertama kali hitung
convert();
</script>

<template>
  <div class="satuan-berat">
    <h1 style="text-align: center">Konversi Satuan Berat/Massa</h1>

    <!-- Kalkulator Konversi -->
    <div class="calculator">
      <div class="input-group">
        <input type="number" v-model="inputValue" min="0" step="any" />
        <select v-model="fromUnit">
          <option v-for="item in satuanBerat" :value="item.value">
            {{ item.name }}
          </option>
        </select>
      </div>

      <div class="conversion-arrow">
        <span>→</span>
      </div>

      <div class="output-group">
        <input type="number" :value="result.toFixed(6)" readonly />
        <select v-model="toUnit">
          <option v-for="item in satuanBerat" :value="item.value">
            {{ item.name }}
          </option>
        </select>
      </div>
    </div>

    <!-- Penjelasan -->
    <div class="container-guide">
      <div class="pengertian">
        <h2>Pengertian Satuan Berat/Massa</h2>
        <p>
          Satuan berat/massa adalah besaran untuk mengukur jumlah materi dalam
          suatu benda. Dalam sistem metrik, satuan dasar massa adalah kilogram
          (kg). Konversi satuan massa dalam sistem metrik bersifat desimal
          (berbasis 10).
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
          Konversi satuan massa dalam sistem metrik mengikuti pola:<br />
          <strong
            >Nilai tujuan = (Nilai asal × Faktor asal) ÷ Faktor tujuan</strong
          >
        </p>
      </div>

      <div class="conversion-table">
        <h3>Tabel Konversi Satuan Massa</h3>
        <table>
          <tr>
            <th>Satuan</th>
            <th>Dalam Kilogram</th>
            <th>Konversi Turun (×10)</th>
            <th>Konversi Naik (÷10)</th>
          </tr>
          <tr v-for="unit in satuanBerat">
            <td>{{ unit.name }}</td>
            <td>{{ unit.factor }} kg</td>
            <td>
              1 {{ unit.value }} = 10
              {{
                satuanBerat[
                  satuanBerat.findIndex((u) => u.value === unit.value) + 1
                ]?.value || "-"
              }}
            </td>
            <td>
              1 {{ unit.value }} = 0.1
              {{
                satuanBerat[
                  satuanBerat.findIndex((u) => u.value === unit.value) - 1
                ]?.value || "-"
              }}
            </td>
          </tr>
        </table>
      </div>

      <div class="contoh">
        <h2>Contoh Konversi</h2>
        <p>
          • 1 kg = 1000 g (turun 3 tingkat, ×10 ×10 ×10)<br />
          • 1 cg = 0.00001 kg (naik 5 tingkat, ÷10 ÷10 ÷10 ÷10 ÷10)<br />
          • 1 hg = 100 g (turun 1 tingkat, ×10)
        </p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.satuan-berat {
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
