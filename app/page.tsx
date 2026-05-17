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
  AlertTriangle,
  ChevronRight,
  Star,
  Zap,
} from "lucide-react";

export default function Page() {
  const telefon = "0532 686 06 68";
  const telLink = "tel:+905326860668";
  const whatsappLink =
    "https://wa.me/905326860668?text=Merhaba%20Piramit%20Tesisat,%20tesisat%20hizmetleriniz%20hakk%C4%B1nda%20bilgi%20ve%20teklif%20almak%20istiyorum.";

  const sorunlar = [
    "Su kaçağı var",
    "Lavabo tıkandı",
    "Gider kokusu geliyor",
    "Batarya değişecek",
    "Petek bağlantısı lazım",
    "Genel tesisat işi var",
  ];

  const hizmetler = [
    {
      icon: <Droplets className="h-6 w-6" />,
      title: "Su Kaçağı & Arıza",
      desc: "Su tesisatı problemlerinde hızlı tespit, doğru müdahale ve temiz onarım.",
      image: "/slayt1.jpg",
    },
    {
      icon: <Wrench className="h-6 w-6" />,
      title: "Tıkanıklık Açma",
      desc: "Lavabo, banyo, mutfak ve gider tıkanıklıklarında pratik çözüm.",
      image: "/slayt2.jpg",
    },
    {
      icon: <Flame className="h-6 w-6" />,
      title: "Petek & Isıtma",
      desc: "Petek, vana, bağlantı ve ısıtma tesisatı işlemlerinde güvenilir işçilik.",
      image: "/slayt3.jpg",
    },
    {
      icon: <Gauge className="h-6 w-6" />,
      title: "Batarya & Lavabo",
      desc: "Batarya montajı, lavabo bağlantısı ve küçük tesisat işlemleri.",
      image: "/slayt4.jpg",
    },
  ];

  return (
    <main className="min-h-screen w-full overflow-x-hidden bg-[#f6efe3] text-[#132033]">
      {/* ÜST HERO */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#fff9ef] via-[#f6efe3] to-[#eaf6ff]">
        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-[#38bdf8]/20 blur-3xl" />
        <div className="absolute -left-28 top-52 h-80 w-80 rounded-full bg-white/80 blur-3xl" />
        <div className="absolute bottom-0 left-0 h-40 w-full bg-gradient-to-t from-[#f6efe3] to-transparent" />

        <div className="relative mx-auto w-full max-w-7xl px-4 pb-16 pt-6 md:px-8 md:pb-24 md:pt-9">
          {/* NAVBAR */}
          <div className="mb-10 flex items-center justify-between gap-4 rounded-full border border-[#e4d6c3] bg-white/80 px-4 py-3 shadow-sm backdrop-blur-xl">
            <div>
              <p className="text-xs font-black tracking-[0.32em] text-[#0284c7]">
                PİRAMİT TESİSAT
              </p>
              <p className="mt-1 text-xs text-[#667085] md:text-sm">
                Ankara Bağlıca • Tesisat & Arıza Çözümleri
              </p>
            </div>

            <div className="hidden items-center gap-3 md:flex">
              <a
                href={whatsappLink}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-3 text-sm font-black text-white shadow-lg transition hover:scale-105"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp
              </a>

              <a
                href={telLink}
                className="flex items-center gap-2 rounded-full bg-[#132033] px-5 py-3 text-sm font-black text-white shadow-lg transition hover:scale-105"
              >
                <Phone className="h-4 w-4" />
                {telefon}
              </a>
            </div>
          </div>

          {/* HERO GRID */}
          <div className="grid items-center gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14">
            {/* SOL METİN */}
            <div>
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#bae6fd] bg-white/85 px-4 py-2 shadow-sm">
                <MapPin className="h-4 w-4 text-[#0284c7]" />
                <span className="text-xs font-bold text-[#334155] md:text-sm">
                  Ankara Bağlıca ve çevresinde hızlı servis
                </span>
              </div>

              <h1 className="max-w-3xl text-5xl font-black leading-[0.92] tracking-tight text-[#132033] md:text-7xl">
                Tesisat sorununuzu
                <span className="block bg-gradient-to-r from-[#0284c7] via-[#0ea5e9] to-[#38bdf8] bg-clip-text text-transparent">
                  büyümeden çözelim.
                </span>
              </h1>

              <div className="mt-6 max-w-2xl rounded-[28px] border border-white bg-white/70 p-5 shadow-sm backdrop-blur">
                <p className="text-[17px] font-semibold leading-8 text-[#334155] md:text-[22px] md:leading-9">
                  <span className="font-black text-[#132033]">
                    Su kaçağı, tıkanıklık, lavabo, batarya, gider ve petek
                    tesisatı
                  </span>{" "}
                  işlerinizde Piramit Tesisat ile hızlı iletişim kurun. Sorunu
                  anlatın, çözüm için hemen yönlendirelim.
                </p>
              </div>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center justify-center gap-3 rounded-2xl bg-[#25D366] px-7 py-4 text-base font-black text-white shadow-xl transition hover:scale-[1.02]"
                >
                  <MessageCircle className="h-5 w-5" />
                  WhatsApp’tan Hemen Yaz
                  <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                </a>

                <a
                  href={telLink}
                  className="flex items-center justify-center gap-3 rounded-2xl bg-[#132033] px-7 py-4 text-base font-black text-white shadow-xl transition hover:scale-[1.02]"
                >
                  <Phone className="h-5 w-5" />
                  Hemen Ara
                </a>
              </div>

              <div className="mt-7 grid max-w-2xl grid-cols-3 gap-3">
                {[
                  ["01", "Sorunu Yaz"],
                  ["02", "Bilgi Al"],
                  ["03", "Çözüm Başlasın"],
                ].map(([no, text]) => (
                  <div
                    key={no}
                    className="rounded-3xl border border-[#eadfce] bg-white/80 p-4 shadow-sm"
                  >
                    <p className="text-2xl font-black text-[#0284c7]">{no}</p>
                    <p className="mt-1 text-xs font-bold text-[#64748b]">
                      {text}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* SAĞ GÖRSEL PANEL */}
            <div className="relative">
              <div className="absolute -inset-6 rounded-full bg-[#38bdf8]/20 blur-3xl" />

              <div className="relative overflow-hidden rounded-[38px] border border-white bg-white p-3 shadow-2xl md:p-4">
                <div className="relative overflow-hidden rounded-[30px]">
                  <img
                    src="/gorsel.jpg"
                    alt="Piramit Tesisat iş başında"
                    className="h-[360px] w-full object-cover md:h-[560px]"
                  />

                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#06111f]/85 via-[#06111f]/30 to-transparent p-5 md:p-7">
                    <div className="max-w-md rounded-3xl border border-white/15 bg-white/15 p-4 text-white backdrop-blur-md">
                      <div className="mb-3 flex items-center gap-2">
                        <Zap className="h-5 w-5 text-[#7dd3fc]" />
                        <p className="text-sm font-black">
                          Hızlı müdahale için arayın veya yazın
                        </p>
                      </div>

                      <p className="text-sm leading-relaxed text-white/80">
                        Tıkanıklık, kaçak, lavabo, batarya ve petek işlemleri
                        için konumunuzu ve sorunu WhatsApp’tan iletin.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 pt-3">
                  <a
                    href={telLink}
                    className="flex items-center justify-center gap-2 rounded-2xl bg-[#132033] px-4 py-4 font-black text-white transition hover:scale-[1.02]"
                  >
                    <Phone className="h-5 w-5" />
                    Ara
                  </a>

                  <a
                    href={whatsappLink}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-center gap-2 rounded-2xl bg-[#25D366] px-4 py-4 font-black text-white transition hover:scale-[1.02]"
                  >
                    <MessageCircle className="h-5 w-5" />
                    Yaz
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* HIZLI SORUN SEÇİMİ */}
          <div className="mt-14 rounded-[36px] border border-[#eadfce] bg-white/85 p-5 shadow-xl backdrop-blur md:p-7">
            <div className="mb-5 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="text-xs font-black tracking-[0.28em] text-[#0284c7]">
                  HIZLI İLETİŞİM
                </p>
                <h2 className="mt-2 text-2xl font-black text-[#132033] md:text-4xl">
                  Hangi tesisat sorunu için destek istiyorsunuz?
                </h2>
              </div>

              <a
                href={whatsappLink}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-2xl bg-[#25D366] px-5 py-3 text-sm font-black text-white shadow-lg transition hover:scale-[1.02]"
              >
                Sorunu WhatsApp’tan Yaz
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {sorunlar.map((sorun, i) => (
                <a
                  key={i}
                  href={`https://wa.me/905326860668?text=Merhaba%20Piramit%20Tesisat,%20${encodeURIComponent(
                    sorun
                  )}%20i%C3%A7in%20bilgi%20almak%20istiyorum.`}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center justify-between rounded-2xl border border-[#e8dac7] bg-[#fffaf1] px-4 py-4 transition hover:border-[#0284c7]/40 hover:bg-[#f0f9ff] hover:shadow-md"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#e0f2fe] text-[#0284c7]">
                      <AlertTriangle className="h-4 w-4" />
                    </span>

                    <span className="text-sm font-black text-[#132033]">
                      {sorun}
                    </span>
                  </div>

                  <ChevronRight className="h-5 w-5 text-[#0284c7] transition group-hover:translate-x-1" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* HİZMETLER */}
      <section className="relative bg-[#f6efe3] px-4 py-16 md:px-8">
        <div className="mx-auto w-full max-w-7xl">
          <div className="mb-8 text-center">
            <p className="text-xs font-black tracking-[0.35em] text-[#0284c7]">
              HİZMETLER
            </p>
            <h2 className="mt-2 text-3xl font-black text-[#132033] md:text-5xl">
              Tesisat işleriniz için net çözümler
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-[#64748b] md:text-base">
              Müşterinin sayfada sadece okuması değil, hizmetleri inceleyip
              hızlıca iletişime geçmesi için kurgulandı.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {hizmetler.map((item, i) => (
              <div
                key={i}
                className="group overflow-hidden rounded-[32px] border border-[#eadfce] bg-white shadow-lg transition hover:-translate-y-1 hover:shadow-2xl"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#06111f]/75 to-transparent" />
                  <div className="absolute bottom-4 left-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-[#0284c7] shadow-lg">
                    {item.icon}
                  </div>
                </div>

                <div className="p-5">
                  <h3 className="text-lg font-black text-[#132033]">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-[#64748b]">
                    {item.desc}
                  </p>

                  <a
                    href={whatsappLink}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-5 flex items-center justify-between rounded-2xl bg-[#f0f9ff] px-4 py-3 text-sm font-black text-[#0284c7] transition group-hover:bg-[#0284c7] group-hover:text-white"
                  >
                    Bilgi Al
                    <ArrowRight className="h-4 w-4" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* GÜVEN / SÜREÇ */}
      <section className="bg-[#fff8ec] px-4 py-16 md:px-8">
        <div className="mx-auto grid w-full max-w-7xl gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="rounded-[36px] border border-[#eadfce] bg-white p-7 shadow-xl md:p-10">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-[#e0f2fe] px-4 py-2 text-[#0284c7]">
              <ShieldCheck className="h-4 w-4" />
              <span className="text-xs font-black tracking-wide">
                NEDEN PİRAMİT TESİSAT?
              </span>
            </div>

            <h2 className="text-3xl font-black leading-tight text-[#132033] md:text-5xl">
              Arıza büyümeden doğru müdahale.
            </h2>

            <p className="mt-4 leading-relaxed text-[#64748b]">
              Tesisat sorunlarında en önemli konu zamanında iletişime geçmek ve
              sorunu doğru anlatmaktır. Bu yüzden sayfanın her bölümünde hızlı
              arama ve WhatsApp yönlendirmesi bulunur.
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <a
                href={telLink}
                className="flex items-center justify-center gap-3 rounded-2xl bg-[#132033] px-6 py-4 font-black text-white shadow-lg transition hover:scale-[1.02]"
              >
                <Phone className="h-5 w-5" />
                Hemen Ara
              </a>

              <a
                href={whatsappLink}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-3 rounded-2xl bg-[#25D366] px-6 py-4 font-black text-white shadow-lg transition hover:scale-[1.02]"
              >
                <MessageCircle className="h-5 w-5" />
                WhatsApp’tan Yaz
              </a>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {[
              {
                icon: <Clock className="h-5 w-5" />,
                title: "Hızlı Geri Dönüş",
                desc: "Telefon veya WhatsApp üzerinden hızlı iletişim.",
              },
              {
                icon: <Gauge className="h-5 w-5" />,
                title: "Net Yönlendirme",
                desc: "Soruna göre uygulanacak işlem için bilgi verilir.",
              },
              {
                icon: <Building2 className="h-5 w-5" />,
                title: "Ev & İş Yeri",
                desc: "Daire, ofis, apartman ve işletmeler için destek.",
              },
              {
                icon: <Star className="h-5 w-5" />,
                title: "Düzenli İşçilik",
                desc: "Çalışma alanına özen gösteren temiz uygulama.",
              },
              {
                icon: <MapPin className="h-5 w-5" />,
                title: "Bağlıca Bölgesi",
                desc: "Ankara Bağlıca ve çevresine odaklı hizmet.",
              },
              {
                icon: <CheckCircle2 className="h-5 w-5" />,
                title: "Çözüm Odaklı",
                desc: "Gereksiz işlem yerine ihtiyaca yönelik müdahale.",
              },
            ].map((item, i) => (
              <div
                key={i}
                className="rounded-[28px] border border-[#eadfce] bg-white p-5 shadow-md transition hover:-translate-y-1 hover:shadow-xl"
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
        </div>
      </section>

      {/* SLAYT + KONUM */}
      <section className="bg-[#f6efe3] px-4 py-16 md:px-8">
        <div className="mx-auto grid w-full max-w-7xl gap-8 lg:grid-cols-[1.05fr_0.95fr]">
          {/* SLAYT */}
          <div>
            <div className="mb-6">
              <p className="text-xs font-black tracking-[0.35em] text-[#0284c7]">
                UYGULAMA GÖRSELLERİ
              </p>
              <h2 className="mt-2 text-3xl font-black text-[#132033] md:text-5xl">
                İş başında Piramit Tesisat
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#64748b] md:text-base">
                Gerçek hizmet hissi veren görsellerle müşteri sayfada daha uzun
                kalır ve güven duygusu artar.
              </p>
            </div>

            <div className="relative h-[260px] overflow-hidden rounded-[36px] border border-white bg-white shadow-2xl md:h-[560px]">
              {[1, 2, 3, 4].map((numara) => (
                <img
                  key={numara}
                  src={`/slayt${numara}.jpg`}
                  alt={`Piramit Tesisat uygulama görseli ${numara}`}
                  className={`fade-slide fade-slide-${numara}`}
                />
              ))}

              <div className="absolute bottom-4 left-4 right-4 rounded-3xl border border-white/20 bg-[#06111f]/70 p-4 text-white backdrop-blur-md">
                <p className="text-sm font-black md:text-base">
                  Tesisat sorununuzu fotoğrafla WhatsApp’tan iletin.
                </p>
                <p className="mt-1 text-xs text-white/75 md:text-sm">
                  Daha hızlı bilgi almak için arıza görseli gönderebilirsiniz.
                </p>
              </div>
            </div>
          </div>

          {/* KONUM + CTA */}
          <div className="flex flex-col gap-5">
            <div className="rounded-[34px] border border-[#eadfce] bg-white p-6 shadow-xl md:p-8">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-[#e0f2fe] px-4 py-2 text-[#0284c7]">
                <MapPin className="h-4 w-4" />
                <span className="text-xs font-black tracking-wide">KONUM</span>
              </div>

              <h2 className="text-3xl font-black text-[#132033] md:text-4xl">
                Ankara Bağlıca’da tesisat hizmeti
              </h2>

              <p className="mt-4 text-base leading-relaxed text-[#64748b] md:text-lg">
                Bağlıca ve çevresinde su tesisatı, tıkanıklık, gider, batarya,
                lavabo ve petek işlemleri için hızlı iletişim kurabilirsiniz.
              </p>

              <a
                href="https://www.google.com/maps/search/?api=1&query=Ankara%20Ba%C4%9Fl%C4%B1ca"
                target="_blank"
                rel="noreferrer"
                className="mt-6 flex items-center justify-between rounded-3xl bg-gradient-to-br from-[#f8fbff] via-white to-[#dff4ff] p-5 shadow-inner transition hover:scale-[1.01]"
              >
                <div>
                  <p className="text-sm font-black text-[#0284c7]">
                    Google Maps
                  </p>
                  <p className="mt-1 text-xl font-black text-[#132033]">
                    Ankara / Bağlıca
                  </p>
                </div>

                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#0284c7] text-white">
                  <ArrowRight className="h-5 w-5" />
                </span>
              </a>
            </div>

            <div className="rounded-[34px] border border-[#dbeafe] bg-gradient-to-br from-white via-[#f8fbff] to-[#dff4ff] p-6 shadow-xl md:p-8">
              <Sparkles className="mb-4 h-8 w-8 text-[#0284c7]" />

              <h2 className="text-3xl font-black leading-tight text-[#132033] md:text-4xl">
                Sorunu anlatın, hızlıca dönüş almanız için yönlendirelim.
              </h2>

              <div className="mt-6 space-y-3">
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
                  "Su tesisatı ve tıkanıklık çözümleri",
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

      {/* ALT SABİT CTA */}
      <div className="fixed bottom-4 left-1/2 z-50 flex w-[calc(100%-24px)] max-w-md -translate-x-1/2 items-center gap-2 rounded-full border border-white bg-white/95 p-2 shadow-2xl backdrop-blur md:left-auto md:right-4 md:w-auto md:translate-x-0">
        <a
          href={telLink}
          className="flex flex-1 items-center justify-center gap-2 rounded-full bg-[#132033] px-4 py-3 text-sm font-black text-white transition hover:scale-105 md:flex-none"
        >
          <Phone className="h-4 w-4" />
          Ara
        </a>

        <a
          href={whatsappLink}
          target="_blank"
          rel="noreferrer"
          className="flex flex-1 items-center justify-center gap-2 rounded-full bg-[#25D366] px-4 py-3 text-sm font-black text-white transition hover:scale-105 md:flex-none"
        >
          <MessageCircle className="h-4 w-4" />
          WhatsApp
        </a>
      </div>
    </main>
  );
}