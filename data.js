const EXAM_DATA = [
  {
    id: '1-1',
    title: '1. Dönem 1. Sınav',
    summary: `<h3 style="color:var(--primary); margin-top:0;">BÖLÜM 1: Mobil Dünyaya Giriş ve Hazırlık</h3>
<strong>1. Uygulama Geliştirme Yöntemleri</strong>
<ul style="margin-top:5px; margin-bottom:15px; padding-left:20px;">
  <li><b>Native (Yerel):</b> Tek bir işletim sistemine özel (Java/Kotlin). En yüksek performans.</li>
  <li><b>Cross Platform (Çapraz):</b> Tek kodla birden fazla sistemde (Dart/JS). Orta-yüksek performans.</li>
</ul>
<strong>2. Kurulum Laboratuvarı</strong>
<ul style="margin-top:5px; margin-bottom:15px; padding-left:20px;">
  <li><b>JDK:</b> Kod derlemek için gerekli "araç çantası".</li>
  <li><b>JRE:</b> Sadece yazılmış Java programlarını "çalıştırmak" içindir.</li>
  <li><b>Android Studio & SDK:</b> Kod yazdığımız editör (Studio) ve kütüphanelerin (SDK) toplamı.</li>
  <li><b>AVD:</b> Telefon olmadan bilgisayarda test yapmayı sağlayan sanal cihazdır.</li>
</ul>
<div style="background:var(--secondary); color:#fff; padding:10px; border-radius:5px; margin-bottom:15px; border-left:4px solid var(--accent);">
  <i>⚠️ Sınavda Çıkabilir!</i> Kurulumdan sonra Ortam Değişkenlerini (PATH) düzenlemek Java komutlarını her yerden tanımak için kritiktir. Kurulum yollarında Türkçe karakter kullanılmamalıdır.
</div>
<strong>3. Benzetme Köşesi (Mutfak)</strong>
<ul style="margin-top:5px; margin-bottom:15px; padding-left:20px;">
  <li><b>Android Studio:</b> Mutfağın kendisidir.</li>
  <li><b>JDK:</b> Bıçak seti, ocak vb. temel araçlardır.</li>
  <li><b>SDK:</b> Hazır gelen malzemelerdir (un, tuz vb. kütüphaneler).</li>
</ul>
<strong>4. Activity Yaşam Döngüsü</strong>
<ol style="margin-top:5px; margin-bottom:15px; padding-left:20px;">
  <li><b>onCreate():</b> Hazırlık yapılır.</li>
  <li><b>onStart():</b> Görünür hale gelir.</li>
  <li><b>onResume():</b> Etkileşim başlar.</li>
  <li><b>onPause():</b> Arka plana düşer.</li>
  <li><b>onDestroy():</b> Sayfa bellekten silinir.</li>
</ol>
<strong>5. Dosya Yapısı</strong>
<ul style="margin-top:5px; margin-bottom:15px; padding-left:20px;">
  <li><b>AndroidManifest.xml:</b> Uygulamanın kimlik kartı ve izinleridir.</li>
  <li><b>java:</b> Mantık kodları (Java dosyaları).</li>
  <li><b>res (Resources):</b> Tasarım deposu (drawable: resimler, layout: XML tasarımları, values: renk/metin/temalar).</li>
</ul>`,
    questions: [
      { q: "Değişkenin dört özelliği nedir?", a: "Türü, adı, değeri ve adresi." },
      { q: "Sabit değişkenler nasıl tanımlanır?", a: "Başına 'final' anahtar kelimesi getirilerek." },
      { q: "x = 10; y = 3; ise x % y sonucu kaçtır?", a: "1 (Mod operatörü kalanı verir)." },
      { q: "İsimlendirme standartlarında kullanıcıAdi hangi gösterimdir?", a: "Camel Case." },
      { q: "Mantıksal 've' operatörü nedir?", a: "&&" },
      { q: "Logcat panelinde hata mesajı yazdırmak için hangi komut kullanılır?", a: "Log.e" },
      { q: "Bir Android projesinde metin değerlerinin tutulduğu dosya hangisidir?", a: "strings.xml" },
      { q: "float sayi = 3.14d; tanımlaması neden yanlıştır?", a: "Sonunda 'd' olduğu için double olarak algılanır." },
      { q: "int x = 5; x += 3; işleminden sonra x kaçtır?", a: "8" },
      { q: "Kod yazarken açıklama satırı neden eklenir?", a: "Kodun okunabilirliğini ve anlaşılırlığını artırmak için." }
    ],
    flashcards: [
      { front: "JDK", back: "Java geliştirme paketi." },
      { front: "SDK", back: "Yazılım geliştirme kiti." },
      { front: "Android Studio", back: "Android uygulamaları için resmi IDE." },
      { front: "Emülatör", back: "Sanal cihaz, telefon simülasyonu." },
      { front: "Veri", back: "İşlenmek üzere tutulan ham bilgi." },
      { front: "Değişken", back: "Hafızada veri saklamak için ayrılan alan." },
      { front: "int", back: "Tam sayı veri tipi." },
      { front: "String", back: "Metinsel veri tipi." },
      { front: "boolean", back: "Mantıksal (true/false) veri tipi." },
      { front: "char", back: "Tek bir karakter tutan veri tipi." },
      { front: "double", back: "Hassas ondalıklı sayı tipi." },
      { front: "final", back: "Sabit değer tanımlamak için kullanılır." },
      { front: "Camel Case", back: "ogrenciAdi gibi isimlendirme." },
      { front: "Pascal Case", back: "OgrenciAdi gibi isimlendirme." },
      { front: "% Operatörü", back: "Mod alma (kalanı bulma) operatörü." },
      { front: "++ Operatörü", back: "Değeri 1 artırma." },
      { front: "&& Operatörü", back: "'Ve' mantıksal operatörü." },
      { front: "|| Operatörü", back: "'Veya' mantıksal operatörü." },
      { front: "Logcat", back: "Hata mesajlarını izleme paneli." },
      { front: "breakpoint", back: "Kodun belirli bir satırda durdurulması." }
    ],
    openEndedQuestions: [
      { q: "Android uygulama geliştirmek için gerekli olan JDK ve Android Studio'nun görevlerini açıklayınız.", a: "JDK, Java kodlarının derlenmesi için gerekli geliştirme paketidir; Android Studio ise kod yazma, tasarım yapma ve emülatör yönetimi sunan resmi IDE (tümleşik geliştirme ortamı) yazılımıdır." },
      { q: "Android SDK içerisinde yer alan 'API düzeyi' kavramının uygulama uyumluluğu üzerindeki etkisini açıklayınız.", a: "API düzeyi düştükçe uygulamanın çalışacağı cihaz sayısı artar ancak özellikler azalır; API düzeyi yükseldikçe özellikler artar fakat kapsanan cihaz sayısı azalır." },
      { q: "Java'nın 'Strongly Typed' (kesin yazılmış) bir dil olmasının değişken tanımlama üzerindeki etkisi nedir?", a: "Değişkenin oluşturulması sırasında türünün (int, String vb.) tanımlanması zorunludur ve bu tür daha sonra değiştirilemez." },
      { q: "Değişkenlerin sahip olduğu dört temel özellik nedir?", a: "Değişkenin türü, adı, değeri ve adresi (hafızadaki yeri) olmak üzere dört özelliği bulunur." },
      { q: "'Camel Case' isimlendirme kuralını bir örnekle açıklayınız.", a: "İlk harf küçük, diğer sözcüklerin ilk harfi büyük olacak şekilde yazılır; örneğin: ogrenciAdiSoyadi." },
      { q: "Sabit (Constant) nedir ve Java'da hangi anahtar kelime ile tanımlanır?", a: "Program boyunca değeri hiç değişmeyen değişkenlere denir ve final anahtar kelimesi ile tanımlanır." },
      { q: "x = 10; y = 3; ise x % y işleminin sonucu nedir ve bu operatörün adı nedir?", a: "Sonuç 1'dir. Bu operatörün adı 'Mod Alma' (kalanı bulma) operatörüdür." },
      { q: "Mantıksal operatörlerden olan '&&' (Ve) operatörünün çalışma mantığını açıklayınız.", a: "Bağlanan her iki koşul da doğru (true) olduğu sürece true sonucunu üretir; koşullardan biri bile yanlışsa sonuç false olur." },
      { q: "Logcat aracının bir Android geliştiricisi için önemi nedir?", a: "Çalışma zamanında uygulama ile ilgili çıktıları, hata mesajlarını ve geliştiricinin eklediği etiketli mesajları izlemeye yarar." },
      { q: "'if' karar yapısının temel işleyişini açıklayınız.", a: "Belirlenen şart sağlanıyorsa (sonuç true ise) blok içindeki kodlar çalıştırılır; sağlanmıyorsa (false ise) blok atlanır." }
    ]
  },
  {
    id: '1-2',
    title: '1. Dönem 2. Sınav',
    summary: `<h3 style="color:var(--primary); margin-top:0;">BÖLÜM 2: Ekran Tasarımı ve Temel Programlama</h3>
<strong>1. Görünüm Yerleştirme (Layouts)</strong>
<ul style="margin-top:5px; margin-bottom:15px; padding-left:20px;">
  <li><b>LinearLayout:</b> Tren vagonları gibi elemanları alt alta veya yan yana hizalar.</li>
  <li><b>RelativeLayout:</b> Elemanları birbirine veya ekrana göre konumlandırır.</li>
  <li><b>ConstraintLayout:</b> Nesneleri esnek iplerle bağlar; en modern ve esnek yapıdır.</li>
</ul>
<strong>2. Temel Görünüm Sınıfları (UI Elements)</strong>
<ul style="margin-top:5px; margin-bottom:15px; padding-left:20px;">
  <li><b>TextView:</b> Sadece bilgi okumak içindir.</li>
  <li><b>EditText:</b> Kullanıcıdan veri (şifre, isim vb.) almak içindir.</li>
  <li><b>Button:</b> Tıklama olaylarını tetikler.</li>
  <li><b>CheckBox:</b> Birden fazla seçim yapılabilen onay kutusudur.</li>
  <li><b>ProgressBar:</b> İşlemin devam ettiğini gösteren çubuktur.</li>
</ul>
<strong>3. Değişkenler (Market Rafı)</strong>
<p style="margin-top:5px;">Değişkenler marketteki etiketli kutular gibidir:</p>
<ul style="margin-top:5px; margin-bottom:15px; padding-left:20px;">
  <li><b>int:</b> Sadece tam sayı (Kutunun içine kaç elma sığar?).</li>
  <li><b>String:</b> Metin dizileri (Kutunun üzerindeki marka adı).</li>
  <li><b>boolean:</b> İki ihtimal (Kutu dolu mu? True/False).</li>
</ul>
<strong>4. Operatörler ve Örnek Kod</strong>
<pre style="background:#222; color:#0f0; padding:10px; border-radius:5px; overflow-x:auto; margin-bottom:15px; font-size: 0.9em;">
int not = 85;
if (not >= 50 && not <= 100) {
    Log.d("Sonuç", "Başarılı");
}</pre>
<div style="background:var(--secondary); color:#fff; padding:10px; border-radius:5px; margin-bottom:15px; border-left:4px solid var(--accent);">
  <i>⚠️ Sınavda Çıkabilir!</i> Logcat, uygulamanın kara kutusudur. Kod çalışırken arka planda dönen hatalar, mesajlar buradan izlenir. "Uygulama durdu" sorunu için ilk bakılacak yerdir.
</div>`,
    questions: [
      { q: "while ile do-while farkı nedir?", a: "while şartı önce kontrol eder, do-while kodu en az bir kez çalıştırıp sonra kontrol eder." },
      { q: "DRY prensibinin amacı nedir?", a: "Kod tekrarını önlemek (Don't Repeat Yourself)." },
      { q: "Geriye değer döndürmeyen metotların tipi nedir?", a: "void" },
      { q: "OOP'de 'kurabiye kalıbı' neyi temsil eder?", a: "Sınıfı (Class)." },
      { q: "extends ne işe yarar?", a: "Alt sınıfın üst sınıftan özellik miras almasını sağlar." },
      { q: "Bir sınıfın üyelerine sadece o sınıf içinden erişilmesini sağlayan kelime nedir?", a: "private" },
      { q: "break komutu nerede kullanılır?", a: "Döngüleri kırmak veya switch-case yapısından çıkmak için." },
      { q: "Nesne oluştururken hangi anahtar kelime kullanılır?", a: "new" },
      { q: "Metot aşırı yükleme (overloading) nedir?", a: "Aynı isimli metodun farklı parametrelerle tekrar tanımlanmasıdır." },
      { q: "Dizilerin indisleri kaçtan başlar?", a: "0'dan." }
    ],
    flashcards: [
      { front: "if", back: "'Eğer' şartı sağlandığında çalışan yapı." },
      { front: "else", back: "Şart sağlanmadığında çalışan bölüm." },
      { front: "switch-case", back: "Çoklu seçenekli karar yapısı." },
      { front: "break", back: "Döngüden veya case yapısından çıkış sağlar." },
      { front: "for", back: "Sayaçlı döngü yapısı." },
      { front: "while", back: "Şart doğru olduğu sürece dönen döngü." },
      { front: "do-while", back: "Kodu en az bir kez çalıştıran döngü." },
      { front: "DRY", back: "Kendini tekrar etme (Don’t Repeat Yourself)." },
      { front: "Metot", back: "Belirli bir görevi yapan bağımsız kod bloku." },
      { front: "void", back: "Değer döndürmeyen metot tipi." },
      { front: "return", back: "Metottan bir değer döndürmek için kullanılır." },
      { front: "Parametre", back: "Metodun dışarıdan aldığı bilgi." },
      { front: "Overloading", back: "Aynı isimli metodun farklı parametrelerle kullanımı." },
      { front: "Sınıf (Class)", back: "Nesneler için kullanılan şablon." },
      { front: "Nesne (Object)", back: "Sınıftan türetilen örnek." },
      { front: "new", back: "Yeni bir nesne oluşturma kelimesi." },
      { front: "Kapsülleme", back: "Verilere doğrudan erişimi kısıtlama." },
      { front: "Getter/Setter", back: "Kapsüllenmiş veriyi alma/değiştirme metotları." },
      { front: "Kalıtım", back: "Bir sınıfın özelliklerini diğerine aktarması." },
      { front: "extends", back: "Kalıtım yapmak için kullanılır." }
    ],
    openEndedQuestions: [
      { q: "while döngüsü ile do-while döngüsü arasındaki en temel fark nedir?", a: "while döngüsü önce şartı kontrol eder, şart sağlanmazsa hiç çalışmayabilir; do-while döngüsü ise kodu en az bir kez çalıştırdıktan sonra şartı kontrol eder." },
      { q: "Yazılım dünyasındaki DRY (Don’t Repeat Yourself) prensibinin amacı nedir?", a: "Kod tekrarını önleyerek kodun daha yönetilebilir ve hata payının daha az olmasını sağlamaktır." },
      { q: "Bir metodun geriye değer döndürmediğini belirtmek için hangi anahtar kelime kullanılır?", a: "Geri dönüş tipi olarak void anahtar kelimesi kullanılır." },
      { q: "Nesne Tabanlı Programlamada (OOP) 'Sınıf' (Class) kavramını bir benzetme ile açıklayınız.", a: "Sınıflar, nesneleri oluşturmak için kullanılan şablonlardır; örneğin bir ev planı sınıftır, o plana bakılarak inşa edilen gerçek evler ise nesnelerdir." },
      { q: "'Kapsülleme' (Encapsulation) kavramının iki temel adımı nedir?", a: "1. Sınıf özelliklerini private yaparak erişime kapatmak, 2. Bu özelliklere erişmek için public Getter ve Setter metotları tanımlamaktır." },
      { q: "'Yapıcı Metotlar' (Constructors) ne zaman çalışır ve en temel özellikleri nelerdir?", a: "Yeni bir nesne oluşturulduğunda otomatik çalışırlar; sınıf ile aynı isme sahiptirler ve geri dönüş tipleri yoktur." },
      { q: "'Kalıtım' (Inheritance) nedir ve hangi anahtar kelime ile gerçekleştirilir?", a: "Bir sınıfın özellik ve metotlarını başka bir sınıfa aktarmasıdır; extends anahtar kelimesi ile yapılır." },
      { q: "'Çokbiçimlilik' (Polymorphism) kavramını 'Asker' örneği üzerinden açıklayınız.", a: "Tek bir eylemin farklı şekillerde yapılmasıdır; örneğin 'Ateş Et' emri verildiğinde piyadenin tüfekle, tankçının tankla ateş etmesi gibi." },
      { q: "Dizilerin (Array) boyutu ve indis numaralarıyla ilgili temel kurallar nelerdir?", a: "Dizilerin boyutu oluşturulduktan sonra sabittir, değiştirilemez; indis numaraları ise her zaman 0'dan başlar." },
      { q: "ArrayList yapısını standart dizilerden ayıran en önemli özellik nedir?", a: "ArrayList dinamik bir yapıdır; çalışma zamanında istenilen sayıda öge eklenebilir veya silinebilir, boyutu esnektir." }
    ]
  },
  {
    id: '2-1',
    title: '2. Dönem 1. Sınav',
    summary: `<h3 style="color:var(--primary); margin-top:0;">BÖLÜM 3: Karar Yapıları, Döngüler ve NYP</h3>
<strong>1. Karar ve Döngü Yapıları (Yol Ayırımı)</strong>
<ul style="margin-top:5px; margin-bottom:15px; padding-left:20px;">
  <li><b>if-else:</b> Bir şart varsa kullanılır (Şifre doğruysa gir, değilse hata ver).</li>
  <li><b>switch-case:</b> Çok fazla seçenek varsa (Haftanın 7 günü gibi) kullanılır.</li>
  <li><b>for:</b> Tur sayısı belliyse (10 kez ekrana yaz).</li>
  <li><b>while:</b> Şart sağlandığı sürece dön (Kullanıcı çıkış yapmadığı sürece bekle).</li>
</ul>
<strong>2. Benzetme Köşesi (Kurabiye Kalıbı)</strong>
<ul style="margin-top:5px; margin-bottom:15px; padding-left:20px;">
  <li><b>Sınıf (Class):</b> Kurabiye kalıbıdır. Kurabiyenin şekli ve boyutunu belirler.</li>
  <li><b>Nesne (Object):</b> O kalıptan çıkmış, elimizle tutabildiğimiz gerçek kurabiyedir.</li>
  <li><b>Fields (Özellikler):</b> Kurabiyenin malzemesi, rengi.</li>
  <li><b>Methods (Eylemler):</b> Kurabiyenin yenmesi, ufalanması (Kodun yaptığı işler).</li>
</ul>
<strong>3. OOP (Nesne Yönelimli Programlama) Temelleri</strong>
<ul style="margin-top:5px; margin-bottom:15px; padding-left:20px;">
  <li><b>Kapsülleme (Encapsulation):</b> Verileri private yaparak korumaya almaktır.</li>
  <li><b>Getter / Setter:</b> Korunan verilere ulaşan "Güvenlik Görevlileri"dir.</li>
  <li><b>Kalıtım (Inheritance):</b> Bir sınıfın özelliklerini alt sınıfa aktarmasıdır (miras).</li>
  <li><b>Çokbiçimlilik (Polymorphism):</b> Aynı metodun farklı sınıflarda farklı işler yapabilmesidir (Tüfekle veya tankla ateş et vb.).</li>
</ul>
<strong>4. Diziler: Otobüs vs. Tren</strong>
<ul style="margin-top:5px; margin-bottom:15px; padding-left:20px;">
  <li><b>Array (Sabit Dizi):</b> Koltuk sayısı belli olan otobüstür. Sonradan koltuk eklenmez.</li>
  <li><b>ArrayList (Dinamik Liste):</b> Ucu açık trendir, ihtiyaç oldukça vagon eklenebilir.</li>
</ul>`,
    questions: [
      { q: "Activity ilk açıldığında hangi metot çalışır?", a: "onCreate()" },
      { q: "Aktiviteler arası geçiş hangi sınıfla yapılır?", a: "Intent" },
      { q: "Görseller hangi klasöre atılır?", a: "res/drawable" },
      { q: "wrap_content ile match_parent farkı nedir?", a: "wrap_content içerik kadar, match_parent tüm ekran kadar alan kaplar." },
      { q: "İnternet izni hangi dosyaya yazılır?", a: "AndroidManifest.xml" },
      { q: "Fragment'lerin kendine ait yaşam döngüsü var mıdır?", a: "Evet, vardır." },
      { q: "findViewById() yerine kullanılan toplu tanımlama yapısı nedir?", a: "View Binding" },
      { q: "Activity yaşam döngüsünde 'YOK EDİLDİ' aşaması hangisidir?", a: "onDestroy()" },
      { q: "Bir düğmenin tıklanma olayını belirleyen özellik nedir?", a: "onClick" },
      { q: "Tehlikeli izinler hangi Android sürümüyle geldi?", a: "API 23 (Android 6.0)" }
    ],
    flashcards: [
      { front: "Activity", back: "Kullanıcı arayüzüne sahip tek bir ekran." },
      { front: "Life Cycle", back: "Activity'nin yaşam döngüsü süreci." },
      { front: "onCreate()", back: "Activity ilk oluşturulduğunda çağrılan metot." },
      { front: "onDestroy()", back: "Activity yok edilmeden hemen önce çalışır." },
      { front: "Manifest", back: "Uygulamanın kimliği ve izinlerin dosyası." },
      { front: "ConstraintLayout", back: "Görünüşleri birbirine bağlayan esnek yapı." },
      { front: "wrap_content", back: "İçerik kadar alan kapla." },
      { front: "match_parent", back: "Kabın tamamını kapla." },
      { front: "ImageView", back: "Resim gösterme bileşeni." },
      { front: "TextView", back: "Metin gösterme bileşeni." },
      { front: "EditText", back: "Kullanıcıdan veri girişi alan bileşen." },
      { front: "Intent", back: "Ekranlar arası geçiş ve veri taşıma nesnesi." },
      { front: "Fragment", back: "Activity içinde parçalı ekran yapıları." },
      { front: "View Binding", back: "findViewByID yerine geçen modern yapı." },
      { front: "uses-permission", back: "Gerekli izinlerin tanımı." },
      { front: "drawable", back: "Resimlerin saklandığı klasör." },
      { front: "layout", back: "XML arayüz dosyalarının klasörü." },
      { front: "values", back: "Renk ve metin sabitlerinin klasörü." },
      { front: "onCreateView()", back: "Fragment arayüzünün oluşturulduğu yer." },
      { front: "onResume()", back: "Uygulama kullanıcıyla etkileşime geçtiğinde çalışır." }
    ],
    openEndedQuestions: [
      { q: "AndroidManifest.xml dosyasının bir Android projesindeki görevi nedir?", a: "Uygulamanın versiyon numarası, paket ismi, izinleri ve hangi aktivitenin ana ekran (LAUNCHER) olacağı gibi temel yapılandırma bilgilerini tutar." },
      { q: "Android projelerindeki res/values klasörü altında bulunan strings.xml ve colors.xml dosyaları ne amaçla kullanılır?", a: "Proje içinde kullanılan metin sabitlerini (strings) ve renk değerlerini (colors) 'Anahtar-Değer' mantığıyla tutarak merkezi yönetim sağlar." },
      { q: "View Binding yapısı neden tercih edilir?", a: "Kullanıcı arayüzündeki bileşenleri findViewById() kullanmadan, daha güvenli ve hızlı bir şekilde topluca bir sınıfta toplamak için kullanılır." },
      { q: "Bir Activity'nin yaşam döngüsündeki onCreate() ve onDestroy() evrelerini açıklayınız.", a: "onCreate() activity ilk oluşturulduğunda çalışır; onDestroy() ise activity sistem tarafından tamamen yok edilmeden hemen önce çağrılır." },
      { q: "Intent nedir ve hangi durumlarda kullanılır?", a: "Aktiviteler arası geçişi, veri iletişimini veya başka uygulamalarla (örneğin galeriye gitmek) etkileşimi sağlayan nesnedir." },
      { q: "Arayüz tasarımında kullanılan ConstraintLayout yerleşiminin en önemli özelliği nedir?", a: "Görünümleri birbirine ve ekran sınırlarına bağlayarak (kısıtlayarak) farklı ekran boyutlarına uygun esnek tasarımlar yapmayı sağlar." },
      { q: "Tasarımda kullanılan wrap_content ve match_parent değerlerinin farkını yazınız.", a: "wrap_content içeriği kadar alan kaplar; match_parent ise içinde bulunduğu kabın (parent) tamamına yayılır." },
      { q: "Uygulamada resim göstermek için kullanılan bileşen hangisidir ve resim kaynağı hangi nitelikle belirtilir?", a: "ImageView bileşeni kullanılır; resim kaynağı android:src niteliği ile (genellikle drawable klasöründen) belirtilir." },
      { q: "Activity'ler arası veri taşırken kullanılan Serializable yönteminin mantığı nedir?", a: "Farklı türdeki verilerin veya nesnelerin bir paket haline getirilerek aktiviteler arasında taşınmasını sağlar." },
      { q: "Fragment yapısının mobil uygulamalar için sağladığı avantaj nedir?", a: "Bir Activity içinde birden fazla parçalı ekran yapısı oluşturmayı ve bu parçaların (modüllerin) farklı yerlerde tekrar kullanılmasını sağlar." }
    ]
  },
  {
    id: '2-2',
    title: '2. Dönem 2. Sınav',
    summary: `<h3 style="color:var(--primary); margin-top:0;">BÖLÜM 4: Gelişmiş Uygulama Mimarisi ve Yayınlama</h3>
<strong>1. Veri Yönetimi: Cüzdan ve Banka Kasası</strong>
<ul style="margin-top:5px; margin-bottom:15px; padding-left:20px;">
  <li><b>SharedPreferences:</b> Küçük verileri tutan "Cüzdan"dır (tema, beni hatırla vb.).</li>
  <li><b>SQL / Firestore:</b> Binlerce kaydı düzenli tutan devasa "Banka Kasaları"dır.</li>
</ul>
<strong>2. Gelişmiş Bileşenler</strong>
<ul style="margin-top:5px; margin-bottom:15px; padding-left:20px;">
  <li><b>View Binding:</b> XML tasarımını kodla güvenli bir şekilde bağlar.</li>
  <li><b>Fragments:</b> Tekrar kullanılabilir "küçük ekran parçaları"dır.</li>
  <li><b>BroadcastReceiver:</b> Sistem sinyallerini dinleyen "Telsiz"dir.</li>
  <li><b>Services:</b> İşleri arka planda kullanıcı görmeden yapan çalışanlardır.</li>
  <li><b>Sensörler:</b> Cihazın dünyayı hissettiği duyu organlarıdır (ivmeölçer vs.).</li>
</ul>
<strong>3. Uygulama Yayınlama Süreci</strong>
<ol style="margin-top:5px; margin-bottom:15px; padding-left:20px;">
  <li><b>Paketleme:</b> Kod/görseller .apk veya .aab formatına dönüştürülür.</li>
  <li><b>Manifest Kontrolü:</b> İzin/kimlik bilgileri onayı.</li>
  <li><b>Geliştirici Hesabı:</b> Play Console dükkanı açılır.</li>
</ol>
<strong>4. Kritik Kod Analizi: Sensör Kontrolü</strong>
<pre style="background:#222; color:#0f0; padding:10px; border-radius:5px; overflow-x:auto; margin-bottom:15px; font-size:0.85em;">
SensorManager yonetici = (SensorManager) getSystemService(SENSOR_SERVICE);
Sensor ivmeOlcer = yonetici.getDefaultSensor(Sensor.TYPE_ACCELEROMETER);
yonetici.registerListener(this, ivmeOlcer, SensorManager.SENSOR_DELAY_NORMAL);</pre>

<div style="background:var(--secondary); color:#fff; padding:15px; border-radius:5px; margin-top:20px; border-left:4px solid var(--accent);">
  <h4 style="margin-top:0; margin-bottom:10px; color:var(--accent);">EK: Sınav Öncesi Hızlı Kontrol Listesi</h4>
  <p style="margin-bottom:5px;">Sınav kağıdını teslim etmeden önce 10 terim:</p>
  <ul style="margin-top:5px; margin-bottom:0; padding-left:20px; font-size:0.9em; line-height:1.4;">
    <li><b>Activity:</b> Görsel ekran.</li>
    <li><b>SDK:</b> Hazır kütüphane seti.</li>
    <li><b>Intent:</b> Niyet / Mesajcı yapısı.</li>
    <li><b>XML:</b> Ekran tasarım dili.</li>
    <li><b>Layout:</b> Bileşen yerleşim düzeni.</li>
    <li><b>Class:</b> Nesne oluşturma şablonu.</li>
    <li><b>Object:</b> Sınıftan türetilen canlı örnek.</li>
    <li><b>JSON:</b> Hafif veri aktarım formatı.</li>
    <li><b>API:</b> İki yazılımı konuşturan arayüz.</li>
    <li><b>Gradle:</b> Projeyi derleyen/paketleyen sistem.</li>
  </ul>
</div>`,
    questions: [
      { q: "Basit verileri saklamak için ne kullanılır?", a: "SharedPreferences" },
      { q: "Firestore'da tablo yerine ne kullanılır?", a: "Koleksiyon (Collection)." },
      { q: "Yerel veri tabanı oluşturmak için hangi metot kullanılır?", a: "openOrCreateDatabase" },
      { q: "İşletim sisteminden gelen mesajları ne yakalar?", a: "BroadcastReceiver" },
      { q: "SMS göndermek için hangi izin gereklidir?", a: "SEND_SMS" },
      { q: "Market yayımlanmadan önce paylaşılması zorunlu belge nedir?", a: "Gizlilik Politikası" },
      { q: "Cihaz şarjdayken bir görevin çalışmasını sağlayan kısıt nedir?", a: "setRequiresCharging" },
      { q: "Google Play Console hesabının tek seferlik ücreti ne kadardır?", a: "$25" },
      { q: "Veri tabanından verileri getirmek için hangi nesne kullanılır?", a: "Cursor" },
      { q: "Işık şiddetini ölçen sensörün adı nedir?", a: "TYPE_LIGHT" }
    ],
    flashcards: [
      { front: "SharedPreferences", back: "Basit anahtar-değer veri saklama." },
      { front: "SQLite", back: "Yerel ilişkisel veri tabanı." },
      { front: "Cursor", back: "Veri tabanı sonuçlarını okuma nesnesi." },
      { front: "execSQL", back: "SQL komutlarını çalıştırma metodu." },
      { front: "Firebase", back: "Bulut tabanlı veri tabanı sistemleri." },
      { front: "Firestore", back: "NoSQL veri tabanı servisi." },
      { front: "Koleksiyon", back: "Firestore'da doküman grupları." },
      { front: "Doküman", back: "Firestore'daki temel veri birimi." },
      { front: "Service", back: "Arka planda çalışan uzun işlemler." },
      { front: "BroadcastReceiver", back: "İşletim sistemi mesajlarını dinleyen yapı." },
      { front: "SmsManager", back: "SMS işlemlerini yöneten sınıf." },
      { front: "Notification", back: "Bildirim oluşturma yapısı." },
      { front: "Sensor", back: "Cihaz algılayıcılarından veri alma." },
      { front: "WorkManager", back: "Periyodik ve zamanlanmış görevler." },
      { front: "Play Console", back: "Uygulama market yönetim paneli." },
      { front: "APK", back: "Uygulamanın paketlenmiş hali." },
      { front: "Bundle (AAB)", back: "Google Play optimize paket formatı." },
      { front: "Gizlilik Politikası", back: "Market için zorunlu yasal belge." },
      { front: "Signed APK", back: "Dijital imzalı güvenli paket." },
      { front: "Developer Fee", back: "Play Console için ödenen $25 ücret." }
    ],
    openEndedQuestions: [
      { q: "Android 6.0 (API 23) ve sonrasında 'Tehlikeli İzinler' (Dangerous Permissions) için süreç nasıl işler?", a: "Bu izinlerin sadece manifest dosyasında belirtilmesi yetmez; uygulama çalışırken (runtime) kullanıcıdan onay alınması şarttır." },
      { q: "SharedPreferences hangi tür verileri saklamak için uygundur?", a: "Kullanıcı adı, tema tercihi veya uygulama ayarları gibi basit 'Anahtar-Değer' çiftlerini saklamak için uygundur." },
      { q: "Yerel bir veri tabanı oluşturmak için hangi metot kullanılır ve veri tabanı üzerinde nasıl gezinti yapılır?", a: "openOrCreateDatabase metodu ile veri tabanı oluşturulur; veriler üzerinde Cursor nesnesi ile gezinti yapılır." },
      { q: "SQL'deki SELECT komutu ile WHERE yan cümlesinin görevi nedir?", a: "SELECT verileri listeler; WHERE ise bu listelemeyi belirli bir şarta (örneğin id=3 olanlar) göre filtreler." },
      { q: "Firebase Firestore veri tabanının ilişkisel veri tabanlarından temel farkı nedir?", a: "Firestore bir NoSQL veri tabanıdır; verileri tablolar yerine 'Koleksiyon' ve 'Doküman' yapıları içinde hiyerarşik olarak tutar." },
      { q: "BroadcastReceiver (Yayın Alıcı) hangi amaçla kullanılır?", a: "İşletim sisteminden gelen (pil düşük, SMS geldi, uçak modu değişti vb.) veya uygulamalar arası gönderilen sistem mesajlarını dinlemek için kullanılır." },
      { q: "'Ön Plan Servisi' (Foreground Service) ile 'Arka Plan Servisi' arasındaki fark nedir?", a: "Ön plan servisleri, kullanıcıya bir bildirim (Notification) göstererek 'ben çalışıyorum' bilgisini verir ve sistem tarafından kolay kolay kapatılmaz; arka plan servisleri ise kullanıcı fark etmeden çalışır." },
      { q: "WorkManager kullanırken belirlenebilen 'Kısıtlamalar' (Constraints) nelerdir?", a: "Cihazın şarjda olması, internete bağlı olması veya bataryasının düşük olmaması gibi görevin çalışması için gereken şartlardır." },
      { q: "Cihazın üzerindeki ışık şiddetini ölçmek için hangi sensör tipi kullanılır?", a: "Sensor.TYPE_LIGHT (Işık Sensörü) kullanılır." },
      { q: "Bir mobil uygulamayı Google Play'de yayınlamadan önce 'İmzalı Paket' (Signed Bundle/APK) oluşturmanın önemi nedir?", a: "Uygulamanın geliştiriciye ait olduğunu doğrulamak, güvenliği sağlamak ve markete yükleme şartını yerine getirmek için zorunludur." }
    ]
  }
];

window.EXAM_DATA = EXAM_DATA;
