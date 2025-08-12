<script setup></script>

<template>
  <div class="home">
    <div class="content-left">
      <h1>Kalkulator Konversi Satuan</h1>
      <p>
        Aplikasi ini memungkinkan kamu mengkonversi berbagai satuan dasar
        seperti panjang (meter), massa (kilogram), waktu (detik), suhu (Kelvin),
        arus listrik (ampere), jumlah zat (mol), hingga intensitas cahaya
        (kandela). Semua konversi dilakukan secara instan dan akurat.
      </p>

      <RouterLink to="/satuan-panjang" class="btn-start"
        >Get Started</RouterLink
      >
    </div>

    <div class="content-right">
      <div class="container-img">
        <img
          src="../assets/undraw_lightbulb-moment_16av.svg"
          alt="Math Illustration"
        />
      </div>
    </div>
  </div>
</template>

<style scoped>
.home {
  width: 100%;
  height: 100dvh;
  padding: 1rem;
  display: grid;
  grid-template-columns: 1fr 1fr;
  background-color: var(--color-background); /* #f8f5f2 */
}

.content-left {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: flex-start;
  padding: 2rem;
  gap: 1rem;
}

.content-left h1 {
  font-size: 3.5rem;
  margin: 0;
  color: var(--color-headline); /* #232323 */
}

.content-left p {
  font-size: 1.1rem;
  line-height: 1.5;
  color: var(--color-paragraph); /* #222525 */
}

.btn-start {
  width: 200px;
  height: 50px;
  display: flex;
  justify-content: center;
  align-items: center;
  margin-top: 1rem;
  padding: 0.5rem 1rem;
  background-color: var(--color-button); /* #078080 */
  color: var(--color-button-text); /* #232323 */
  text-decoration: none;
  border-radius: 5px;
  transition: background-color 0.3s ease;
  font-weight: bold;
}

.btn-start:hover {
  background-color: var(--color-secondary); /* #f45d48 */
  color: white;
}

.content-right {
  display: flex;
  justify-content: center;
  align-items: center;
}

.content-right .container-img {
  width: 70%;
  height: 70%;
}

.content-right img {
  width: 100%;
  height: 100%;
}

/* Responsive Design */
@media only screen and (max-width: 850px) {
  .home {
    grid-template-columns: 1fr;
    height: auto;
  }

  .content-left,
  .content-right {
    padding: 1rem;
  }

  .content-left {
    order: 2;
  }

  .content-right .container-img {
    width: 75%;
    height: 90%;
  }
}
</style>
