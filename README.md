<div align="center">

# Karmetal OSA 350x450 PLC — Safety 4.0 & Endüstriyel Siber Güvenlik

**Yazılım Mühendisliğinde Güncel Konular** · 7 laboratuvar föyü, SWOT analizi ve sunum videosu

**Hüseyin Enes Ertürk** · 235541019 · Gece Şubesi

<br/>

<a href="video/Karmetal_OSA_Safety40_Sunum.mp4">
  <img src="docs/img/sahne-01-acilis.jpg" alt="Sunum videosunu izle" width="88%"/>
</a>

**▶ [Sunum videosunu izle (76 sn, MP4)](video/Karmetal_OSA_Safety40_Sunum.mp4)**

</div>

---

## Projenin sorusu

> **Bu makineye siber saldırı olursa, zarar gören kim olur?**

Ağa ve uzaktan bakıma bağlanan bir makinede siber güvenlik artık yalnızca veri meselesi değildir. Bu projede, metal sanayisinde seri kesim için kullanılan tam otomatik **Karmetal OSA 350x450 PLC** şerit testere ele alınmış; normal kontrol yolu ile insanı koruyan emniyet yolu ayrıştırılarak tehditler **fiziksel sonuçlarıyla** değerlendirilmiştir.

## İncelenen makine

| Özellik | Değer |
| :-- | :-- |
| Makine tipi | Mafsallı gövde, 0° düz kesim, PLC + enkoder kontrollü tam otomatik şerit testere |
| Motorlar | 4 kW ana motor · 0,37 kW hidrolik · 0,12 kW soğutma & konveyör |
| Kesme hızı | 25–90 m/dk (invertör) |
| Kesim kapasitesi (0°) | Ø350 mm yuvarlak · 295 mm kare · 295 × 450 mm dikdörtgen |
| Şerit · ağırlık | 4300 × 34 × 1,1 mm · ~995 kg |
| Otomasyon | Hareketli PLC paneli · 20 kesim ölçüsü · 50 iş listesi · hidrolik mengene |
| Standart emniyetler | Kapak açılma switch'i · şerit kopma sensörü · gerginlik basıncı düşme duruşu · E-Stop |

<sub>Kaynak: <a href="https://www.karmetal.com.tr/urun/30/osa-350x450-plc">Karmetal ürün sayfası</a></sub>

---

## Laboratuvar föyleri

| | Föy | Çıktı | Öne çıkan sonuç |
| :-: | :-- | :-- | :-- |
| 1 | [Safety Architecture](output/pdf/Lab1_Safety_Architecture.pdf) | Safety Function Map | Emniyet yolu (kapak / şerit / E-Stop → Safety PLC → STO) normal PLC'den ayrı; **uzak bakım arayüzü iki yolun dijital kesişim noktası.** |
| 2 | [IEC 62443 Zone / Conduit](output/pdf/Lab2_IEC62443_Zone_Conduit.pdf) | Zone / Conduit Diagram | 5 bölge: Kurumsal → DMZ → Bakım & İzleme → Makine Kontrol → **Safety Zone** (dışarıdan yazma yok). |
| 3 | [Threat & Risk Matrix](output/pdf/Lab3_Threat_Risk_Matrix.pdf) | Risk Register | Üç senaryo L × S × E ile puanlandı; **S = 3 ise skor düşük olsa bile öne alınır.** |
| 4 | [Secure Remote Access](output/pdf/Lab4_Secure_Remote_Access.pdf) | Secure Architecture | Jump Server · VPN · MFA · kişisel hesap · tam oturum kaydı · varsayılan kapalı + emniyet bağımsızlığı. |
| 5 | [SBOM / CVE / Patch](output/pdf/Lab5_SBOM_CVE_Patch.pdf) | Vulnerability Decision | CVSS 9.8 ≠ panik: bileşen var mı, sürüm etkileniyor mu, açık ulaşılabilir mi? **Önce test, sonra yama.** |
| 6 | [CRA Incident Simulation](output/pdf/Lab6_CRA_Incident_Simulation.pdf) | Incident Workflow | 10:15 → 24 sa erken uyarı → 72 sa bildirim → 14 gün son rapor. **Önce emniyet, sonra kanıt; reset yok.** |
| 7 | [AI Safety Challenge](output/pdf/Lab7_AI_Safety_Challenge.pdf) | AI Fail-Safe Decision | Kamera + YZ kararı tek başına kesim başlatmaz; %90 güven eşiği altında dur, insana sor, fallback. |
| + | [SWOT Analizi](output/pdf/SWOT_Analizi.pdf) | SWOT + Yol Haritası | Kısa / orta / uzun vadeli Safety 4.0 geliştirme adımları. |

<table>
  <tr>
    <td align="center"><a href="output/pdf/Lab1_Safety_Architecture.pdf"><img src="docs/img/pdf-Lab1_Safety_Architecture.png" width="180"/></a><br/><sub>Lab 1</sub></td>
    <td align="center"><a href="output/pdf/Lab2_IEC62443_Zone_Conduit.pdf"><img src="docs/img/pdf-Lab2_IEC62443_Zone_Conduit.png" width="180"/></a><br/><sub>Lab 2</sub></td>
    <td align="center"><a href="output/pdf/Lab3_Threat_Risk_Matrix.pdf"><img src="docs/img/pdf-Lab3_Threat_Risk_Matrix.png" width="180"/></a><br/><sub>Lab 3</sub></td>
    <td align="center"><a href="output/pdf/Lab4_Secure_Remote_Access.pdf"><img src="docs/img/pdf-Lab4_Secure_Remote_Access.png" width="180"/></a><br/><sub>Lab 4</sub></td>
  </tr>
  <tr>
    <td align="center"><a href="output/pdf/Lab5_SBOM_CVE_Patch.pdf"><img src="docs/img/pdf-Lab5_SBOM_CVE_Patch.png" width="180"/></a><br/><sub>Lab 5</sub></td>
    <td align="center"><a href="output/pdf/Lab6_CRA_Incident_Simulation.pdf"><img src="docs/img/pdf-Lab6_CRA_Incident_Simulation.png" width="180"/></a><br/><sub>Lab 6</sub></td>
    <td align="center"><a href="output/pdf/Lab7_AI_Safety_Challenge.pdf"><img src="docs/img/pdf-Lab7_AI_Safety_Challenge.png" width="180"/></a><br/><sub>Lab 7</sub></td>
    <td align="center"><a href="output/pdf/SWOT_Analizi.pdf"><img src="docs/img/pdf-SWOT_Analizi.png" width="180"/></a><br/><sub>SWOT</sub></td>
  </tr>
</table>

---

## Tehdit senaryoları (Lab 3)

Skor = **L** (olasılık) × **S** (şiddet) × **E** (maruziyet), her biri 1–3. Kritik 18–27 · Yüksek 9–17 · Orta 4–8 · Düşük 1–3.

| # | Kim → Hangi kapı → Ne yapar | Fiziksel sonuç | L | S | E | Skor |
| :-: | :-- | :-- | :-: | :-: | :-: | :-- |
| 1 | Yetkisiz saldırgan → sürekli açık uzak servis bağlantısı → kapak emniyet kilidini yazılımdan kapatır | Kapak açıkken 90 m/dk şerit durmaz; **el / kol kesilmesi** | 2 | 3 | 3 | **18 · Kritik** |
| 2 | Zararlı yazılımlı bakım PC → yerel bakım portu / HMI → besleme ve mengene sırasını değiştirir | Operatör parçayı düzeltirken mengene ilerler; **el ezilmesi** | 2 | 3 | 2 | **12 · Yüksek** |
| 3 | Kötüye kullanılan servis hesabı → VPN bakım oturumu → hız limiti ve gerginlik duruş gecikmesini bozar | Şerit kopar, motor geç durur; **4300 mm şerit fırlar** | 1 | 3 | 1 | **3 · Düşük\*** |

<sub>\* S = 3 olduğu için risk kaydında "S=3 Kritik İnceleme" etiketiyle öne alınır.</sub>

---

## Sunum videosu

Yaklaşık 76 saniyelik video makineyi tanıtır, Lab föylerindeki tehdit senaryolarını anlatır ve savunma mimarisiyle kapanır.

| | |
| :-: | :-: |
| <img src="docs/img/sahne-02-makine.jpg"/><br/><sub>Makine tanıtımı</sub> | <img src="docs/img/sahne-03-iki-yol.jpg"/><br/><sub>Lab 1 · İki yol, tek dijital kapı</sub> |
| <img src="docs/img/sahne-04-senaryo1.jpg"/><br/><sub>Lab 3 · Senaryo 1 — Kritik 18</sub> | <img src="docs/img/sahne-05-senaryo3.jpg"/><br/><sub>Lab 3 · Senaryo 3 — S=3 öne alınır</sub> |
| <img src="docs/img/sahne-06-savunma.jpg"/><br/><sub>Lab 2 + 4 · Savunma: iki katman</sub> | <img src="docs/img/sahne-07-lab5-7.jpg"/><br/><sub>Lab 5 · 6 · 7</sub> |

---

## Klasör yapısı

```
├── output/pdf/        Lab 1–7 föyleri ve SWOT analizi (PDF)
├── video/             Sunum videosu (MP4)
├── docs/img/          README görselleri
└── sunum-video/       Videonun proje dosyaları
```
