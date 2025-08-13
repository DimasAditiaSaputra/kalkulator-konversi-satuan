<script setup>
import { ref } from "vue";

const isToggle = ref(false);
const kalkulator = ref(false);

function toggle() {
  isToggle.value = !isToggle.value;
  // Tutup dropdown kalkulator saat menu mobile ditutup
  if (!isToggle.value) {
    kalkulator.value = false;
  }
}

function toggleKalkulator() {
  kalkulator.value = !kalkulator.value;
}
</script>

<template>
  <header class="navbar">
    <div class="container-nav">
      <!-- Logo -->
      <div class="logo">
        <img
          src="https://i.pinimg.com/1200x/55/18/40/551840843a8311045cb040b9d7306eb1.jpg"
          alt="logo kalkulator"
        />
      </div>

      <!-- Navigation -->
      <nav :class="{ open: isToggle }">
        <ul>
          <li>
            <RouterLink to="/" @click="isToggle = false">Home</RouterLink>
          </li>
          <li>
            <RouterLink to="/about" @click="isToggle = false">About</RouterLink>
          </li>
          <li class="dropdown-container">
            <div class="kalkulator" @click="toggleKalkulator">
              Kalkulator
              <span :class="['arrow-icon', { rotated: kalkulator }]"
                >&#x25BA;</span
              >
            </div>
            <transition name="dropdown">
              <div class="menu-kalkulator" v-show="kalkulator">
                <ul>
                  <li @click="isToggle = false">
                    <RouterLink to="/satuan-panjang">Satuan Panjang</RouterLink>
                  </li>
                  <li @click="isToggle = false">
                    <RouterLink to="/satuan-massa">Satuan Berat</RouterLink>
                  </li>
                  <li @click="isToggle = false">
                    <RouterLink to="/satuan-suhu">Satuan Suhu</RouterLink>
                  </li>
                  <li @click="isToggle = false">
                    <RouterLink to="/satuan-waktu">Satuan Waktu</RouterLink>
                  </li>
                  <li @click="isToggle = false">
                    <RouterLink to="/satuan-arus-listrik"
                      >Satuan arus listrik</RouterLink
                    >
                  </li>
                  <li @click="isToggle = false">
                    <RouterLink to="/satuan-jumlah-zat"
                      >Satuan Jumlah Zat</RouterLink
                    >
                  </li>
                  <li @click="isToggle = false">
                    <RouterLink to="/satuan-itensi-cahaya"
                      >Satuan Itensi Cahaya</RouterLink
                    >
                  </li>
                  <li @click="isToggle = false">
                    <RouterLink to="/satuan-volume">Satuan Volume</RouterLink>
                  </li>
                  <li @click="isToggle = false">
                    <RouterLink to="/satuan-kecepatan"
                      >Satuan Kecepatan</RouterLink
                    >
                  </li>
                  <li @click="isToggle = false">
                    <RouterLink to="/satuan-tekanan">Satuan Tekanan</RouterLink>
                  </li>
                  <li @click="isToggle = false">
                    <RouterLink to="/satuan-energi">Satuan Energi</RouterLink>
                  </li>
                </ul>
              </div>
            </transition>
          </li>
        </ul>
      </nav>

      <!-- Hamburger Menu -->
      <div :class="['ham-menu', { active: isToggle }]" @click="toggle">
        <span></span>
        <span></span>
        <span></span>
      </div>
    </div>
  </header>
</template>

<style scoped>
/* Navbar */
.navbar {
  width: 100%;
  padding: 12px 24px;
  background-color: var(--color-highlight); /* #078080 */
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  position: sticky;
  top: 0;
  z-index: 20;
}

.container-nav {
  display: flex;
  align-items: center;
  justify-content: space-between;
  max-width: 1200px;
  margin: 0 auto;
}

/* Logo */
.logo {
  width: 60px;
  height: 60px;
  overflow: hidden;
  border-radius: 50%;
}

.logo img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

/* Navigation */
nav {
  transition: all 0.4s ease;
}

nav ul {
  display: flex;
  gap: 24px;
  list-style: none;
  margin: 0;
  padding: 0;
}

nav ul li a,
nav ul li .kalkulator {
  color: var(--color-main); /* #fffffe */
  text-decoration: none;
  font-size: 1.1rem;
  transition: all 0.3s ease;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 4px;
}

nav ul li a:hover,
nav ul li .kalkulator:hover {
  color: var(--color-secondary); /* #f45d48 */
}

.dropdown-container {
  position: relative;
}

.menu-kalkulator {
  position: absolute;
  background-color: var(--color-highlight);
  padding: 8px 0;
  border-radius: 6px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.15);
  margin-top: 8px;
  z-index: 10;
  right: 0;
  min-width: 180px;
}

.menu-kalkulator ul {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.menu-kalkulator ul li {
  margin: 0;
  padding: 8px 16px;
  transition: background-color 0.2s ease;
}

.menu-kalkulator ul li:hover {
  background-color: rgba(255, 255, 255, 0.1);
}

.menu-kalkulator ul li a {
  color: var(--color-main);
  text-decoration: none;
  display: block;
  width: 100%;
}

.menu-kalkulator ul li a:hover {
  color: var(--color-secondary);
}

.arrow-icon {
  display: inline-block;
  transition: transform 0.3s ease-in-out; /* harus ada di default */
}

.rotated {
  transform: rotate(90deg);
  display: inline-block;
  transition: all 0.3s ease-in-out;
}

/* Dropdown transition */
.dropdown-enter-active,
.dropdown-leave-active {
  transition: all 0.3s ease;
  transform-origin: top center;
}

.dropdown-enter-from,
.dropdown-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}

/* Hamburger Menu */
.ham-menu {
  display: none;
  flex-direction: column;
  gap: 6px;
  cursor: pointer;
  background: var(--color-secondary); /* #f45d48 */
  padding: 10px;
  border-radius: 10px;
  transition: all 0.3s ease;
}

.ham-menu span {
  width: 30px;
  height: 3px;
  background: var(--color-button-text); /* #232323 */
  border-radius: 2px;
  transition: all 0.4s ease;
  transform-origin: left center;
}

.ham-menu span:nth-child(2) {
  width: 24px;
}

.ham-menu span:nth-child(3) {
  width: 18px;
}

.ham-menu.active span:nth-child(1) {
  transform: rotate(45deg);
  width: 25px;
}

.ham-menu.active span:nth-child(2) {
  opacity: 0;
  transform: translateX(-15px);
}

.ham-menu.active span:nth-child(3) {
  transform: rotate(-45deg);
  width: 25px;
}

/* Responsive */
@media (max-width: 768px) {
  nav {
    width: 100%;
    position: absolute;
    top: 80px;
    right: 0;
    left: 0;
    background: var(--color-highlight);
    border-radius: 0 0 8px 8px;
    overflow: hidden;
    max-height: 0;
    opacity: 0;
    padding: 0 20px;
    display: flex;
    flex-direction: column;
    gap: 0;
    transition: max-height 0.4s ease, opacity 0.4s ease, padding 0.4s ease;
  }

  nav.open {
    max-height: 400px;
    opacity: 1;
    padding: 12px 20px;
    gap: 16px;
  }

  nav ul {
    flex-direction: column;
    width: 100%;
    list-style: none;
    padding: 0;
    margin: 0;
  }

  nav ul li {
    width: 100%;
  }

  nav ul li a {
    display: block;
    width: 100%;
    padding: 8px 0;
  }

  .dropdown-container {
    display: flex;
    flex-direction: column;
  }

  .menu-kalkulator {
    position: static;
    box-shadow: none;
    margin-top: 0;
    padding: 0;
    background-color: transparent;
    min-width: auto;
    max-height: 300px; /* atau tinggi yang sesuai */
    overflow-y: auto;
  }

  .menu-kalkulator ul {
    padding-left: 16px;
  }

  .menu-kalkulator ul li {
    padding: 8px 0;
  }

  .ham-menu {
    display: flex;
  }
}
</style>
