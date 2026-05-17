import {
  Phone,
  MessageCircle,
  CheckCircle2,
  ShieldCheck,
  Clock,
  Wrench,
  Sparkles,
  Building2,
  Droplets,
  MapPin,
  Flame,
  ArrowRight,
  Gauge,
} from "lucide-react";

export default function Page() {
  const telefon = "0532 686 06 68";
  const telLink = "tel:+905326860668";
  const whatsappLink =
    "https://wa.me/905326860668?text=Merhaba%20Piramit%20Tesisat,%20tesisat%20hizmetleriniz%20hakk%C4%B1nda%20bilgi%20ve%20teklif%20almak%20istiyorum.";

  return (
    <main className="w-full min-h-screen overflow-x-hidden bg-[#f6efe3] text-[#132033]">
      {/* ÜST ALAN */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#fff8ec] via-[#f6efe3] to-[#e8f4ff]">
        <div className="absolute -top-32 -right-32 h-96 w-96 rounded-full bg-[#38bdf8]/20 blur-3xl" />
        <div className="absolute top-40 -left-32 h-80 w-80 rounded-full bg-white/80 blur-3xl" />

        <div className="relative mx-auto w-full max-w-7xl px-4 pt-7 pb-20 md:px-8 md:pt-10">
          {/* NAVBAR */}
          <div className="mb-12 flex items-center justify-between gap-4 rounded-full border border-[#d8cbb8] bg-white/75 px-4 py-3 shadow-sm backdrop-blur-xl">
            <div>
              <p className="text-xs font-black tracking-[0.32em] text-[#0284c7]">
                PİRAMİT TESİSAT
              </p>
              <p className="mt-1 text-xs text-[#5d6b7d] md:text-sm">
                Ankara Bağlıca • Tesisat & Arıza Çözümleri
              </p>
            </div>

            <a
              href={telLink}
              className="hidden items-center gap-2 rounded-full bg-[#132033] px-5 py-3 text-sm font-black text-white shadow-xl transition hover:scale-105 md:flex"
            >
              <Phone className="h-4 w-4" />
              {telefon}
            </a>
          </div>

          {/* HERO */}
          <div className="grid items-center gap-10 md:grid-cols-[1.05fr_0.95fr] md:gap-14">
            <div>
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#bae6fd] bg-white/80 px-4 py-2 shadow-sm">
                <MapPin className="h-4 w-4 text-[#0284c7]" />
                <span className="text-xs font-bold text-[#334155] md:text-sm">
                  Ankara Bağlıca ve çevresinde hızlı servis
                </span>
              </div>

              <h1 className="max-w-3xl text-5xl font-black leading-[0.95] tracking-tight text-[#132033] md:text-7xl">
                Tesisat Arızanız İçin
                <span className="block bg-gradient-to-r from-[#0284c7] via-[#0ea5e9] to-[#38bdf8] bg-clip-text text-transparent">
                  Güvenilir Çözüm
                </span>
              </h1>

           <p className="mt-6 max-w-2xl text-[17px] leading-8 font-medium text-[#334155] md:text-[24px] md:leading-10">
  <span className="font-bold text-[#132033]">
    Su kaçağı, tıkanıklık, lavabo, batarya, gider, petek ve genel tesisat işlerinizde
  </span>{" "}
  <span className="font-extrabold bg-gradient-to-r from-[#0284c7] to-[#38bdf8] bg-clip-text text-transparent">
    Piramit Tesisat
  </span>{" "}
  ile hızlı iletişim kurun. Sorunu netleştirelim, size en uygun çözümü birlikte belirleyelim.
</p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center justify-center gap-3 rounded-2xl bg-[#25D366] px-7 py-4 font-black text-white shadow-xl transition hover:scale-[1.02]"
                >
                  <MessageCircle className="h-5 w-5" />
                  WhatsApp’tan Teklif Al
                  <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                </a>

                <a
                  href={telLink}
                  className="flex items-center justify-center gap-3 rounded-2xl bg-[#132033] px-7 py-4 font-black text-white shadow-xl transition hover:scale-[1.02]"
                >
                  <Phone className="h-5 w-5" />
                  Hemen Ara
                </a>
              </div>

              <div className="mt-8 grid max-w-2xl grid-cols-3 gap-3">
                {[
                  ["01", "Hızlı İletişim"],
                  ["02", "Arıza Tespiti"],
                  ["03", "Temiz İşçilik"],
                ].map(([no, text]) => (
                  <div
                    key={no}
                    className="rounded-3xl border border-[#e5d8c8] bg-white/75 p-4 shadow-sm"
                  >
                    <p className="text-2xl font-black text-[#0284c7]">{no}</p>
                    <p className="mt-1 text-xs font-semibold text-[#64748b]">
                      {text}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* SAĞ GÖRSEL PANEL */}
            <div className="relative">
              <div className="absolute -inset-5 rounded-full bg-[#38bdf8]/20 blur-3xl" />

              <div className="relative rounded-[36px] border border-white bg-white/80 p-4 shadow-2xl backdrop-blur-xl md:p-6">
                <div className="overflow-hidden rounded-[28px] border border-[#e5e7eb] bg-white">
                  <img
                    src="/gorsel.jpg"
                    alt="Piramit Tesisat çalışma alanı"
                    className="h-[320px] w-full object-cover md:h-[460px]"
                  />
                </div>

                <div className="mt-4 grid grid-cols-2 gap-3">
                  <div className="rounded-3xl border border-[#dbeafe] bg-[#f8fbff] p-4">
                    <Droplets className="mb-2 h-5 w-5 text-[#0284c7]" />
                    <p className="font-black text-[#132033]">Su Tesisatı</p>
                    <p className="mt-1 text-xs text-[#64748b]">
                      Kaçak, bağlantı ve onarım
                    </p>
                  </div>

                  <div className="rounded-3xl border border-[#dbeafe] bg-[#f8fbff] p-4">
                    <Wrench className="mb-2 h-5 w-5 text-[#0284c7]" />
                    <p className="font-black text-[#132033]">Gider Açma</p>
                    <p className="mt-1 text-xs text-[#64748b]">
                      Lavabo, banyo ve mutfak
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* HİZMET KARTLARI */}
          <div className="mt-16 grid gap-4 md:grid-cols-4">
            {[
              {
                icon: <Droplets className="h-6 w-6" />,
                title: "Su Kaçağı & Arıza",
                desc: "Su tesisatı problemlerinde hızlı tespit ve doğru müdahale.",
              },
              {
                icon: <Wrench className="h-6 w-6" />,
                title: "Tıkanıklık Açma",
                desc: "Lavabo, gider, mutfak ve banyo tıkanıklıkları için çözüm.",
              },
              {
                icon: <Flame className="h-6 w-6" />,
                title: "Petek & Isıtma",
                desc: "Petek, vana, bağlantı ve ısıtma tesisatı işlemleri.",
              },
              {
                icon: <ShieldCheck className="h-6 w-6" />,
                title: "Temiz İşçilik",
                desc: "Evinize ve iş yerinize uygun düzenli, özenli uygulama.",
              },
            ].map((item, i) => (
              <div
                key={i}
                className="group rounded-[30px] border border-[#eadfce] bg-white p-6 text-[#132033] shadow-lg transition hover:-translate-y-1 hover:shadow-2xl"
              >
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#e0f2fe] text-[#0284c7] transition group-hover:bg-[#0284c7] group-hover:text-white">
                  {item.icon}
                </div>

                <h3 className="text-lg font-black">{item.title}</h3>

                <p className="mt-2 text-sm leading-relaxed text-[#64748b]">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ALT İÇERİK */}
      <section className="relative bg-[#f6efe3] px-4 py-16 md:px-8">
        <div className="mx-auto w-full max-w-7xl">
          {/* GÜVEN BLOĞU */}
          <div className="grid gap-4 md:grid-cols-3">
            {[
              {
                icon: <Clock className="h-5 w-5" />,
                title: "Hızlı Geri Dönüş",
                desc: "WhatsApp veya telefonla ulaştığınızda sorununuza göre hızlı yönlendirme yapılır.",
              },
              {
                icon: <Gauge className="h-5 w-5" />,
                title: "Net Çözüm Odaklı",
                desc: "Gereksiz işlem yerine arızaya uygun doğru çözüm hedeflenir.",
              },
              {
                icon: <Building2 className="h-5 w-5" />,
                title: "Ev & İş Yeri",
                desc: "Daire, apartman, ofis ve işletmeler için tesisat desteği verilir.",
              },
            ].map((item, i) => (
              <div
                key={i}
                className="rounded-[28px] border border-[#eadfce] bg-white/85 p-6 shadow-md"
              >
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl bg-[#e0f2fe] text-[#0284c7]">
                  {item.icon}
                </div>

                <h3 className="font-black text-[#132033]">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#64748b]">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>

          {/* SLAYT GÖRSEL ALANI */}
          <div className="mx-auto mt-16 w-full max-w-5xl">
            <div className="mb-6 text-center">
              <p className="text-xs font-black tracking-[0.35em] text-[#0284c7]">
                PİRAMİT TESİSAT
              </p>
              <h2 className="mt-2 text-3xl font-black text-[#132033] md:text-5xl">
                Tesisat Uygulama Görselleri
              </h2>
              <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-[#64748b] md:text-base">
                Yapılan işler, hizmet kalitesi ve çalışma alanları
              </p>
            </div>

            <div className="relative h-[240px] overflow-hidden rounded-[36px] border border-white bg-white shadow-2xl md:h-[500px]">
              {[1, 2, 3, 4].map((numara) => (
                <img
                  key={numara}
                  src={`/slayt${numara}.jpg`}
                  alt={`Piramit Tesisat uygulama görseli ${numara}`}
                  className={`fade-slide fade-slide-${numara}`}
                />
              ))}
            </div>
          </div>
{/* KONUM ALANI */}
<div className="mx-auto mt-16 w-full max-w-5xl">
  <div className="rounded-[34px] border border-[#eadfce] bg-white p-6 shadow-xl md:p-8">
    <div className="grid items-center gap-6 md:grid-cols-[1fr_0.8fr]">
      <div>
        <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-[#e0f2fe] px-4 py-2 text-[#0284c7]">
          <MapPin className="h-4 w-4" />
          <span className="text-xs font-black tracking-wide">
            KONUM
          </span>
        </div>

        <h2 className="text-3xl font-black text-[#132033] md:text-4xl">
          Ankara Bağlıca’da Tesisat Hizmeti
        </h2>

        <p className="mt-4 text-base leading-relaxed text-[#64748b] md:text-lg">
          Piramit Tesisat olarak Ankara Bağlıca ve çevresinde su tesisatı,
          tıkanıklık açma, batarya, lavabo, gider ve petek tesisatı
          işlemlerinde hizmet veriyoruz.
        </p>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <a
            href="https://www.google.com/maps/search/?api=1&query=Ankara%20Ba%C4%9Fl%C4%B1ca"
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-center gap-3 rounded-2xl bg-[#132033] px-6 py-4 font-black text-white shadow-lg transition hover:scale-[1.02]"
          >
            <MapPin className="h-5 w-5" />
            Haritada Gör
          </a>

          <a
            href={whatsappLink}
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-center gap-3 rounded-2xl bg-[#25D366] px-6 py-4 font-black text-white shadow-lg transition hover:scale-[1.02]"
          >
            <MessageCircle className="h-5 w-5" />
            Konum İçin Yaz
          </a>
        </div>
      </div>

      <a
        href="https://www.google.com/maps/search/?api=1&query=Ankara%20Ba%C4%9Fl%C4%B1ca"
        target="_blank"
        rel="noreferrer"
        className="group relative min-h-[260px] overflow-hidden rounded-[28px] border border-[#dbeafe] bg-gradient-to-br from-[#f8fbff] via-white to-[#dff4ff] p-6 shadow-inner"
      >
        <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-[#38bdf8]/25 blur-2xl" />
        <div className="absolute -bottom-12 -left-12 h-44 w-44 rounded-full bg-[#0284c7]/15 blur-2xl" />

        <div className="relative flex h-full min-h-[220px] flex-col justify-between">
          <div>
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#0284c7] text-white shadow-lg">
              <MapPin className="h-7 w-7" />
            </div>

            <h3 className="mt-5 text-2xl font-black text-[#132033]">
              Ankara / Bağlıca
            </h3>

            <p className="mt-2 text-sm leading-relaxed text-[#64748b]">
              Yol tarifi almak veya hizmet bölgesi hakkında bilgi almak için
              harita bağlantısını açabilirsiniz.
            </p>
          </div>

          <div className="mt-6 flex items-center justify-between rounded-2xl bg-white px-4 py-3 shadow-sm">
            <span className="text-sm font-black text-[#0284c7]">
              Google Maps’te Aç
            </span>
            <ArrowRight className="h-5 w-5 text-[#0284c7] transition group-hover:translate-x-1" />
          </div>
        </div>
      </a>
    </div>
  </div>
</div>
          {/* ALT CTA */}
          <div className="mt-16 grid items-stretch gap-6 md:grid-cols-[1fr_0.8fr]">
            <div className="rounded-[34px] border border-[#dbeafe] bg-gradient-to-br from-white via-[#f8fbff] to-[#dff4ff] p-7 text-[#132033] shadow-xl md:p-10">
              <Sparkles className="mb-4 h-8 w-8 text-[#0284c7]" />

              <h2 className="text-3xl font-black leading-tight md:text-5xl">
                Tesisat problemini ertelemeden çözüme ulaştırın.
              </h2>

              <p className="mt-4 leading-relaxed text-[#4b5b6b]">
                Su kaçağı, tıkanıklık, gider, lavabo, batarya, petek ve genel
                tesisat işleriniz için hemen arayın veya WhatsApp’tan yazın.
              </p>
            </div>

            <div className="rounded-[34px] bg-white p-6 text-[#132033] shadow-xl md:p-8">
              <div className="space-y-3">
                <a
                  href={telLink}
                  className="flex w-full items-center justify-center gap-3 rounded-2xl bg-[#132033] py-4 font-black text-white transition hover:opacity-90"
                >
                  <Phone className="h-5 w-5" />
                  {telefon}
                </a>

                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noreferrer"
                  className="flex w-full items-center justify-center gap-3 rounded-2xl bg-[#25D366] py-4 font-black text-white transition hover:scale-[1.01]"
                >
                  <MessageCircle className="h-5 w-5" />
                  WhatsApp’tan Yaz
                </a>
              </div>

              <div className="mt-6 space-y-3">
                {[
                  "Ankara Bağlıca ve çevresinde hizmet",
                  "Su tesisatı, tıkanıklık ve arıza çözümleri",
                  "Ev, apartman, ofis ve iş yeri tesisat işleri",
                  "Hızlı iletişim ve temiz işçilik",
                ].map((text, i) => (
                  <div key={i} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-[1px] h-5 w-5 shrink-0 text-[#0284c7]" />
                    <p className="text-sm font-semibold text-[#475569]">
                      {text}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* YÜZEN BUTONLAR */}
      <div className="fixed bottom-4 right-3 z-50 flex flex-col gap-3">
        <a
          href={telLink}
          className="flex items-center gap-2 rounded-full bg-white px-3 py-2 text-[#132033] shadow-2xl transition hover:scale-105"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#0284c7] text-white">
            <Phone className="h-4 w-4" />
          </span>

          <span className="whitespace-nowrap text-xs font-black md:text-sm">
            Hemen Ara
          </span>
        </a>

        <a
          href={whatsappLink}
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-2 rounded-full bg-[#25D366] px-3 py-2 text-white shadow-2xl transition hover:scale-105"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#25D366]">
            <MessageCircle className="h-4 w-4" />
          </span>

          <span className="whitespace-nowrap text-xs font-black md:text-sm">
            Hemen Yaz
          </span>
        </a>
      </div>
    </main>
  );
}