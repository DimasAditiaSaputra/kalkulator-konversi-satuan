<script setup>
import { RouterLink } from "vue-router";
</script>

<template>
  <div class="about">
    <div class="about-container">
      <div class="about-header">
        <h1>Tentang Aplikasi Kalkulator Konversi Satuan</h1>
        <p class="subtitle">
          Solusi praktis untuk semua kebutuhan konversi satuan Anda
        </p>
      </div>

      <div class="about-content">
        <div class="about-card">
          <h2>📊 Apa Itu Aplikasi Ini?</h2>
          <p>
            Aplikasi Kalkulator Konversi Satuan adalah platform digital yang
            memungkinkan pengguna untuk dengan mudah mengkonversi berbagai
            satuan pengukuran dalam berbagai kategori. Dibangun dengan teknologi
            Vue.js, aplikasi ini menawarkan antarmuka yang intuitif dan
            pengalaman pengguna yang mulus.
          </p>
        </div>

        <div class="about-card">
          <h2>⚙️ Fitur Unggulan</h2>
          <ul>
            <li>
              Konversi satuan panjang (meter, kilometer, centimeter, mil, inci,
              kaki, yard, dll)
            </li>
            <li>
              Konversi satuan berat/massa (kilogram, gram, miligram, ons, pound,
              ton, dll)
            </li>
            <li>Konversi suhu (Celsius, Fahrenheit, Kelvin, Reamur)</li>
            <li>
              Konversi waktu (detik, menit, jam, hari, minggu, tahun, dll)
            </li>
            <li>Konversi arus listrik (ampere, miliampere, kiloampere)</li>
            <li>Konversi jumlah zat (mol, milimol, kilomol)</li>
            <li>Konversi intensitas cahaya (kandela, lumen, lux)</li>
            <li>
              Konversi satuan luas (meter persegi, hektar, kilometer persegi,
              dll)
            </li>
            <li>
              Konversi satuan volume (liter, mililiter, meter kubik, galon, dll)
            </li>
            <li>
              Konversi satuan kecepatan (meter/detik, km/jam, mil/jam, knot)
            </li>
            <li>Konversi satuan tekanan (Pascal, atm, bar, mmHg, psi)</li>
            <li>Konversi satuan energi (Joule, kalori, kWh, eV)</li>
            <li>Antarmuka yang bersih dan mudah digunakan</li>
            <li>Hasil perhitungan yang akurat dan instan</li>
            <li>Desain responsif yang bekerja di semua perangkat</li>
          </ul>
        </div>

        <div class="about-card">
          <h2>🎨 Desain & Teknologi</h2>
          <p>
            Aplikasi ini menggunakan color palette yang modern dan mudah dibaca
            dengan kombinasi:
          </p>
          <div class="color-palette">
            <div
              class="color-box"
              style="background-color: var(--color-highlight)"
            ></div>
            <div
              class="color-box"
              style="background-color: var(--color-secondary)"
            ></div>
            <div
              class="color-box"
              style="background-color: var(--color-headline)"
            ></div>
            <div
              class="color-box"
              style="
                background-color: var(--color-background);
                border: 1px solid #ccc;
              "
            ></div>
          </div>
          <p>
            Dibangun dengan Vue 3 Composition API, Vue Router, dan CSS modern
            dengan dukungan penuh untuk tampilan mobile dan desktop.
          </p>
        </div>

        <div class="about-card">
          <h2>🚀 Mulai Menggunakan</h2>
          <p>
            Untuk mulai menggunakan aplikasi, klik tombol di bawah ini atau
            pilih menu konversi yang diinginkan dari navigasi atas.
          </p>
          <RouterLink to="/" class="btn-start">Kembali ke Beranda</RouterLink>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.about {
  width: 100%;
  min-height: 100dvh;
  padding: 2rem;
  background-color: var(--color-background);
}

.about-container {
  max-width: 1200px;
  margin: 0 auto;
}

.about-header {
  text-align: center;
  margin-bottom: 3rem;
}

.about-header h1 {
  font-size: 2.5rem;
  color: var(--color-headline);
  margin-bottom: 1rem;
}

.subtitle {
  font-size: 1.2rem;
  color: var(--color-paragraph);
  max-width: 700px;
  margin: 0 auto;
}

.about-content {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
}

.about-card {
  background-color: var(--color-main);
  padding: 2rem;
  border-radius: 10px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.about-card:nth-child(2) {
  order: 4;
}

.about-card h2 {
  color: var(--color-highlight);
  margin-top: 0;
  margin-bottom: 1rem;
  font-size: 1.5rem;
}

.about-card p {
  color: var(--color-paragraph);
  line-height: 1.6;
}

.about-card ul {
  padding-left: 1.5rem;
  color: var(--color-paragraph);
}

.about-card li {
  margin-bottom: 0.5rem;
  line-height: 1.5;
}

.btn-start {
  display: inline-block;
  margin-top: 1.5rem;
  padding: 0.8rem 1.5rem;
  background-color: var(--color-button);
  color: var(--color-button-text);
  text-decoration: none;
  border-radius: 5px;
  font-weight: bold;
  transition: all 0.3s ease;
}

.btn-start:hover {
  background-color: var(--color-secondary);
  color: white;
  transform: translateY(-2px);
}

.color-palette {
  display: flex;
  gap: 1rem;
  margin: 1.5rem 0;
}

.color-box {
  width: 60px;
  height: 60px;
  border-radius: 8px;
  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1);
}

/* Responsive Design */
@media (max-width: 768px) {
  .about-header h1 {
    font-size: 2rem;
  }

  .about-content {
    grid-template-columns: 1fr;
  }

  .about-card {
    padding: 1.5rem;
    margin-bottom: 1.5rem;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  }

  .color-box {
    width: 50px;
    height: 50px;
    border-radius: 6px;
  }
}
</style>
