/*
  RADEN İç Mimarlık — proje ve görsel veri dosyası
  -------------------------------------------------
  Yeni iş eklemek için ilgili listeye bir satır ekleyin; sayfa kendini günceller.
  - gorsel : büyük görsel (lightbox)          → assets/img/...
  - kucuk  : küçük görsel (ızgara)             → assets/img/...-k.jpg
  - kategori (projeler): mutfak | giyinme | banyo | ticari
  - tur (cizimRender)  : render | malzeme | cizim
  - kaynak / kaynakUrl : görselin alındığı yer (Google profili / Instagram gönderisi)
  Not: "cizim" türünde henüz görsel yok; teknik çizim/eskiz eklendiğinde filtre kendiliğinden görünür.
*/
window.RADEN_KATEGORILER = {
  mutfak: "Mutfak",
  giyinme: "Giyinme & Yatak",
  banyo: "Banyo",
  ticari: "Ticari alan"
};

window.RADEN_TURLER = {
  render: "Render",
  malzeme: "Malzeme",
  cizim: "Çizim"
};

var GOOGLE = "https://maps.app.goo.gl/pr5fNJKFqz6UCEj7A";
var IG = function (kod) { return "https://www.instagram.com/p/" + kod + "/"; };

window.RADEN_PROJELER = [
  { baslik: "Mutfak — lake kapaklar, aydınlatmalı nişler", kategori: "mutfak", gorsel: "assets/img/g07.jpg", kucuk: "assets/img/g07-k.jpg", oran: "3/4", kaynak: "Google profili", kaynakUrl: GOOGLE },
  { baslik: "Mutfak — camlı vitrin dolapları", kategori: "mutfak", gorsel: "assets/img/g09.jpg", kucuk: "assets/img/g09-k.jpg", oran: "3/4", kaynak: "Google profili", kaynakUrl: GOOGLE },
  { baslik: "Giyinme dolabı ve makyaj masası", kategori: "giyinme", gorsel: "assets/img/i05.jpg", kucuk: "assets/img/i05-k.jpg", oran: "4/5", kaynak: "Instagram", kaynakUrl: IG("DffjCvoEQVL") },
  { baslik: "Ticari alan — Rizay Otomotiv", kategori: "ticari", gorsel: "assets/img/i10.jpg", kucuk: "assets/img/i10-k.jpg", oran: "3/4", kaynak: "Instagram", kaynakUrl: IG("De2hd36R7Us") },
  { baslik: "Banyo — bordo mermer, ahşap dolap", kategori: "banyo", gorsel: "assets/img/i07.jpg", kucuk: "assets/img/i07-k.jpg", oran: "3/4", kaynak: "Instagram", kaynakUrl: IG("DfanB1jRBl5") },
  { baslik: "Mutfak — tezgâh ve üst dolap hattı", kategori: "mutfak", gorsel: "assets/img/g02.jpg", kucuk: "assets/img/g02-k.jpg", oran: "9/16", kaynak: "Google profili", kaynakUrl: GOOGLE },
  { baslik: "Giyinme dolabı — siyah çerçeveli cam kapaklar", kategori: "giyinme", gorsel: "assets/img/i04.jpg", kucuk: "assets/img/i04-k.jpg", oran: "4/5", kaynak: "Instagram", kaynakUrl: IG("DffjFrhEX-J") },
  { baslik: "Ticari alan — merdiven ve ahşap çıtalar", kategori: "ticari", gorsel: "assets/img/i12.jpg", kucuk: "assets/img/i12-k.jpg", oran: "3/4", kaynak: "Instagram", kaynakUrl: IG("De2hVjwxDuu") },
  { baslik: "Mutfak — koridor boyunca dolap", kategori: "mutfak", gorsel: "assets/img/g06.jpg", kucuk: "assets/img/g06-k.jpg", oran: "9/16", kaynak: "Google profili", kaynakUrl: GOOGLE },
  { baslik: "Banyo — mermer duvar, ahşap paneller", kategori: "banyo", gorsel: "assets/img/i09.jpg", kucuk: "assets/img/i09-k.jpg", oran: "3/4", kaynak: "Instagram", kaynakUrl: IG("Dfam3dpxdov") },
  { baslik: "Giyinme dolabı — iç aydınlatma", kategori: "giyinme", gorsel: "assets/img/i06.jpg", kucuk: "assets/img/i06-k.jpg", oran: "4/5", kaynak: "Instagram", kaynakUrl: IG("Dffi9bFkaCg") },
  { baslik: "Ticari alan — Rizay Otomotiv sergi duvarı", kategori: "ticari", gorsel: "assets/img/i11.jpg", kucuk: "assets/img/i11-k.jpg", oran: "4/3", kaynak: "Instagram", kaynakUrl: IG("De2hburxx5I") },
  { baslik: "Mutfak — vitrin ve tezgâh", kategori: "mutfak", gorsel: "assets/img/g08.jpg", kucuk: "assets/img/g08-k.jpg", oran: "9/16", kaynak: "Google profili", kaynakUrl: GOOGLE },
  { baslik: "Yatak odası — kapitone yatak", kategori: "giyinme", gorsel: "assets/img/g05.jpg", kucuk: "assets/img/g05-k.jpg", oran: "1/1", kaynak: "Google profili", kaynakUrl: GOOGLE }
];

window.RADEN_CIZIM_RENDER = [
  { baslik: "Banyo — ahşap çıtalı ayna duvarı", tur: "render", gorsel: "assets/img/g01.jpg", kucuk: "assets/img/g01-k.jpg", oran: "1/1", kaynak: "Google profili", kaynakUrl: GOOGLE },
  { baslik: "Yatak odası", tur: "render", gorsel: "assets/img/g03.jpg", kucuk: "assets/img/g03-k.jpg", oran: "16/9", kaynak: "Google profili", kaynakUrl: GOOGLE },
  { baslik: "Teras / yaşam alanı", tur: "render", gorsel: "assets/img/g10.jpg", kucuk: "assets/img/g10-k.jpg", oran: "1/1", kaynak: "Google profili", kaynakUrl: GOOGLE },
  { baslik: "Malzeme paleti — mermer, ahşap, taş", tur: "malzeme", gorsel: "assets/img/i08.jpg", kucuk: "assets/img/i08-k.jpg", oran: "4/5", kaynak: "Instagram", kaynakUrl: IG("Dfam60DRz_p") }
];
