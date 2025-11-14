// Adapter functions untuk memastikan kompatibilitas dengan komponen yang ada

// Fungsi helper untuk Event
export const getEventName = (event) => event.nama;
export const getEventDescription = (event) => event.deskripsi;
export const getEventDate = (event) => event.tanggal;
export const getEventTime = (event) => event.waktu;
export const getEventLocation = (event) => event.tempat;
export const getEventQuota = (event) => event.kuota;
export const getEventPrice = (event) => event.harga;
export const getEventCategory = (event) => event.kategori;
export const getEventRegisteredCount = (event) => event.jumlahTerdaftar;
export const getInstructorName = (event) => event.instruktur.nama;
export const getInstructorBio = (event) => event.instruktur.bio;
export const getInstructorPhoto = (event) => event.instruktur.foto;

// Fungsi helper untuk Portfolio
export const getPortfolioTitle = (portfolio) => portfolio.judul;
export const getPortfolioImages = (portfolio) => portfolio.dokumentasi;
export const getPortfolioDescription = (portfolio) => portfolio.deskripsi;
export const getPortfolioDate = (portfolio) => portfolio.tanggal;
export const getPortfolioCategory = (portfolio) => portfolio.kategori;

// Fungsi helper untuk Pendaftaran
export const getRegistrationEventName = (registration) => registration.eventNama;
export const getRegistrationDate = (registration) => registration.tanggalDaftar;
export const getRegistrationStatus = (registration) => registration.status;
export const getRegistrationTotalPrice = (registration) => 
  registration.pembayaran?.jumlah || 0;
export const getPaymentProof = (registration) => 
  registration.pembayaran?.bukti;
