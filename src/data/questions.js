// Soruların hepsi burada. Yeni soru eklemek için bir bloğu kopyalayıp çoğalt.
// correctIndex: doğru şıkkın sırası (0 = A, 1 = B, 2 = C, 3 = D)
export const questions = [
  {
    id: 1,
    text: 'Ben bir dedektif olsam hangi karakterde olurdum?',
    options: [
      { text: 'Her şeyi çözen, herkesten zeki dedektif', message: 'Abartıyorsun! Yanlış.' },
      { text: 'Herkesten şüphelenen, her olayı inceleyen', message: 'Yanlış!!' },
      { text: 'Olayla alakası yokken olayın ortasında kalan', message: 'Aferin!! Durduk yere ölen lavuk olurdum kesin' },
      { text: 'Her şeyi çözüp kimseye anlatmayan', message: 'Patrick Jane’i severim ama o değilim cano.' },
    ],
    correctIndex: 2,
  },
  {
    id: 2,
    text: 'Benimle tatile çıkılsa en olası senaryo nedir?',
    options: [
      { text: 'Her şeyi önceden planlarım', message: 'Bunu seçtiysen beni gram tanımıyorsun.' },
      { text: 'Kayboluruz ama eğleniriz', message: 'Aferin kingo, sen bu işi yapıyorsun!' },
      { text: 'Tatilin yarısını uyuyarak geçiririm', message: 'Şaşırtmaca vardı. Uykuyu çok severim ama uyumanın da vakti zamanı olur.' },
      { text: 'Bir şeye sinirlenir, tüm günü zehir ederim', message: 'normalde yaparım da tatildeyiz diye yapmam.' },
    ],
    correctIndex: 1,
  },
  {
    id: 3,
    text: 'Benimle tartışmaya giren birinin en büyük hatası nedir?',
    options: [
      { text: 'Bana mantıksız bir şey söylemek', message: 'He de geç.' },
      { text: 'Haksızken haklı olduğunu iddia etmek', message: 'Sonsuz döngü sonsuza kadar tartışırız.' },
      { text: 'Konuyu değiştirmeye çalışmak', message: 'Değiştirsin ya ayak uydurur gibi yaparım.' },
      { text: 'Benim bir şeyi unutacağımı sanmak', message: 'B12 eksik kesin unuturum.' },
    ],
    correctIndex: 1,
  },
  {
    id: 4,
    text: 'Gece 03.00’te beni EN OLASI ne yaparken bulursun?',
    options: [
      { text: 'Overthink + daydreaming', message: 'Yess! Her zaman her yerde.' },
      { text: 'Eski konuşmaları okurken', message: 'Hiç yapmam bu arada.' },
      { text: 'Yeni bir proje düşünürken', message: 'Akademik girl olamadım.' },
      { text: 'İnternette alakasız şeyler araştırırken', message: 'En olası dedim!!' },
    ],
    correctIndex: 0,
  },
  {
    id: 5,
    text: 'Telefonumun şarjı %1 kalsa ne yaparım?',
    options: [
      { text: 'Panikle şarj aleti ararım', message: 'Panik yap ve her şeyi sat.' },
      { text: 'Şarjım bitene kadar kullanmaya devam ederim', message: '%20’nin altındaysa panik yaparız.' },
      { text: 'Her şeyi kapatıp tasarruf moduna geçerim', message: 'TikTok’suz yapamam.' },
      { text: 'Birinin telefonunu isterim', message: 'Asla yapmam.' },
    ],
    correctIndex: 0,
  },
  {
    id: 6,
    text: 'Bir yere geç kalıyorsam sebebi ne olabilir?',
    options: [
      { text: 'Hazırlanmam uzun sürmüştür', message: 'Bana hazırlanmam için 1 saatten az süre verirseniz geç kalırım.' },
      { text: 'Son dakikada bir işle uğraşmışımdır', message: 'Yanlış cevap.' },
      { text: 'Yolda bir şey dikkatimi çekmiştir', message: 'Yanlış cevap.' },
      { text: 'Gitmek için kendimi ikna etmem gerekiyordur', message: 'Yanlış ben her yere gelirim ya.' },
    ],
    correctIndex: 0,
  },
  {
    id: 7,
    text: 'Benim en sevmediğim mevsim hangisi?',
    options: [
      { text: 'Yaz', message: 'Aşktır bizim için.' },
      { text: 'Kış', message: 'Nefret ya!' },
      { text: 'İlkbahar', message: 'Ben bahar insanıyım.' },
      { text: 'Sonbahar', message: 'Yormaz ya.' },
    ],
    correctIndex: 1,
  },
  {
    id: 8,
    text: 'Benim en belirgin özelliğim ne?',
    options: [
      { text: 'Her şeyi fazla analiz etmek', message: 'Çok da kasmıcan cano.' },
      { text: 'Her şeyi akışına bırakmak', message: 'Su akar, yolunu bulur.' },
      { text: 'Sürekli konuşmak', message: 'Az ve öz konuşcan.' },
      { text: 'Hiçbir şeyi kafaya takmamak', message: 'Overthink izin vermiyor.' },
    ],
    correctIndex: 1,
  },
  {
    id: 9,
    text: 'Beni enn çok ne mutlu eder?',
    options: [
      { text: 'Beklemediğim güzel bir mesaj', message: 'Yanlış cevap.' },
      { text: 'Sevdiğim insanlarla vakit geçirmek', message: 'Yanlış cevap ama yanlış anlaşılmasın bunu da severim.' },
      { text: 'Kafamdaki sorunun çözülmesi', message: 'Yanlış cevap.' },
      { text: 'Alarmsız uyanmak', message: 'Hayat bu abi ya!' },
    ],
    correctIndex: 3,
  },
  {
    id: 10,
    text: 'Bir konuda karar veremiyorsam ne yaparım?',
    options: [
      { text: 'İçimden geldiği gibi seçerim', message: 'İçimde kanser olacağına çıksın konser olsun.' },
      { text: 'Her ihtimali tek tek değerlendiririm', message: 'Kasma kanka.' },
      { text: 'Birilerine danışırım', message: 'Asla yapmam.' },
      { text: 'Karar vermeyi ertelerim', message: 'Erteleyemem aklım kalır.' },
    ],
    correctIndex: 0,
  },
  {
    id: 11,
    text: 'Galatasaraylı olmasam hangi takımlı olurdum?',
    options: [
      { text: 'Kütahyaspor', message: 'düşme ahmedim düşme' },
      { text: 'Bursaspor', message: 'Teksaass!' },
      { text: 'Akşehirspor', message: 'Tuzaktı, düştün abicim.' },
      { text: 'Eskişehirspor', message: 'Eses severiz de abartmayalım.' },
    ],
    correctIndex: 1,
  },
  {
    id: 12,
    text: 'Benim hayalimdeki evin olmazsa olmazı nedir?',
    options: [
      { text: 'Kocaman bir mutfak', message: 'İsterim de yoksa yoktur.' },
      { text: 'Kocaman bir balkon', message: 'Olmazsa olmazımdır.' },
      { text: 'Kocaman bir bahçe', message: 'İsterim de yoksa yoktur.' },
      { text: 'Kocaman bir oyuncu odası', message: 'İsterim de olmasa da olur.' },
    ],
    correctIndex: 1,
  },
  {
    id: 13,
    text: 'Bir arkadaşım bana “Sana bir şey anlatacağım ama kızma.” derse ne olur?',
    options: [
      { text: 'Daha anlatmadan 50 senaryo kurarım.', message: 'Kafada hemen kurarız abi.' },
      { text: 'Sakin sakin dinlerim.', message: 'Sakin kalamam.' },
      { text: 'Mesajı çok sonradan görürüm.', message: 'Bağımlıyım abi, anında görürüm.' },
      { text: 'Önce kendimi hazırlarım.', message: 'Bodoslama dalarız.' },
    ],
    correctIndex: 0,
  },
  {
    id: 14,
    text: 'İleride ne olmak istiyorum?',
    options: [
      { text: 'Bilgisayar mühendisi', message: 'Yok bunu istemiyorum.' },
      { text: 'Kasiyer', message: 'Abartma.' },
      { text: 'PR açan influencer', message: 'Hayaldir mesela.' },
      { text: 'Tır şoförü', message: 'Yol yorar, sarmaz.' },
    ],
    correctIndex: 2,
  },
  {
    id: 15,
    text: 'En sevdiğim şehir neresi?',
    options: [
      { text: 'Balıkesir', message: 'Yaşıyoruz sadece.' },
      { text: 'Bursa', message: 'Favori şehrim, bir babadır bizim için.' },
      { text: 'Akşehir', message: 'Dostlarım olmasa bok gibi şehir.' },
      { text: 'Kütahya', message: 'Kütoştur ama fav değildir abi.' },
    ],
    correctIndex: 1,
  },
]