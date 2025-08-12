import { createApp } from "vue";
import { createMemoryHistory, createRouter } from "vue-router";
import "./style.css";
import App from "./App.vue";

import HomeView from "./components/HomeView.vue";
import AboutView from "./components/AboutView.vue";

// Kalkulator View
import SatuanPanjang from "./components/kalkulator/SatuanPanjang.vue";
import SatuanMassa from "./components/kalkulator/SatuanMassa.vue";
import SatuanSuhu from "./components/kalkulator/SatuanSuhu.vue";
import SatuanWaktu from "./components/kalkulator/SatuanWaktu.vue";
import SatuanArusListrik from "./components/kalkulator/SatuanArusListrik.vue";
import SatuanJumlahZat from "./components/kalkulator/SatuanJumlahZat.vue";
import SatuanItensiCahaya from "./components/kalkulator/SatuanItensiCahaya.vue";
import SatuanVolume from "./components/kalkulator/SatuanVolume.vue";
import SatuanKecepatan from "./components/kalkulator/SatuanKecepatan.vue";
import SatuanTekanan from "./components/kalkulator/SatuanTekanan.vue";
import SatuanEnergi from "./components/kalkulator/SatuanEnergi.vue";

const routes = [
  { path: "/", component: HomeView },
  { path: "/about", component: AboutView },
  { path: "/satuan-panjang", component: SatuanPanjang },
  { path: "/satuan-massa", component: SatuanMassa },
  { path: "/satuan-suhu", component: SatuanSuhu },
  { path: "/satuan-waktu", component: SatuanWaktu },
  { path: "/satuan-arus-listrik", component: SatuanArusListrik },
  { path: "/satuan-jumlah-zat", component: SatuanJumlahZat },
  { path: "/satuan-itensi-cahaya", component: SatuanItensiCahaya },
  { path: "/satuan-volume", component: SatuanVolume },
  { path: "/satuan-kecepatan", component: SatuanKecepatan },
  { path: "/satuan-tekanan", component: SatuanTekanan },
  { path: "/satuan-energi", component: SatuanEnergi },
];

const router = createRouter({
  history: createMemoryHistory(),
  routes,
});

createApp(App).use(router).mount("#app");
