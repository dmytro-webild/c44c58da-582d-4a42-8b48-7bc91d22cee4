"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCTA from '@/components/sections/contact/ContactCTA';
import FaqBase from '@/components/sections/faq/FaqBase';
import FeatureCardThree from '@/components/sections/feature/featureCardThree/FeatureCardThree';
import FooterLogoReveal from '@/components/sections/footer/FooterLogoReveal';
import HeroBillboardCarousel from '@/components/sections/hero/HeroBillboardCarousel';
import MetricCardSeven from '@/components/sections/metrics/MetricCardSeven';
import MetricSplitMediaAbout from '@/components/sections/about/MetricSplitMediaAbout';
import NavbarStyleFullscreen from '@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen';
import ProductCardThree from '@/components/sections/product/ProductCardThree';
import TestimonialCardFive from '@/components/sections/testimonial/TestimonialCardFive';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="hover-bubble"
        defaultTextAnimation="reveal-blur"
        borderRadius="soft"
        contentWidth="smallMedium"
        sizing="largeSmallSizeLargeTitles"
        background="noiseDiagonalGradient"
        cardStyle="soft-shadow"
        primaryButtonStyle="primary-glow"
        secondaryButtonStyle="layered"
        headingFontWeight="medium"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleFullscreen
      navItems={[
        {
          name: "Start",
          id: "hero",
        },
        {
          name: "Usługi",
          id: "features",
        },
        {
          name: "Produkty",
          id: "products",
        },
        {
          name: "FAQ",
          id: "faq",
        },
        {
          name: "Kontakt",
          id: "contact",
        },
      ]}
      brandName="ECO Stampa"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroBillboardCarousel
      background={{
        variant: "gradient-bars",
      }}
      title="ECO Stampa: Lider Regeneracji Tuszy i Tonerów"
      description="Profesjonalna regeneracja, która dba o Twoje finanse i środowisko. Wybierz jakość, która trwa."
      tag="Zrównoważony druk"
      buttons={[
        {
          text: "Sprawdź ofertę",
          href: "#products",
        },
      ]}
      mediaItems={[
        {
          imageSrc: "http://img.b2bpic.net/free-photo/still-life-cmyk-toners-assortment_23-2149120687.jpg?_wi=1",
          imageAlt: "Proces regeneracji",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/women-work-office-using-printer_23-2149457013.jpg?_wi=1",
          imageAlt: "Nowoczesne recykling",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/futuristic-representation-water-home-architecture_23-2151048190.jpg?_wi=1",
          imageAlt: "Automatyzacja produkcji",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/women-work-office-using-printer_23-2149457015.jpg?_wi=1",
          imageAlt: "Nowoczesne biuro",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/still-life-cmyk-toners-assortment_23-2149120697.jpg?_wi=1",
          imageAlt: "Produkty gotowe",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/blurred-night-lights_23-2148139372.jpg",
          imageAlt: "Technologia jutra",
        },
      ]}
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardThree
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={false}
      features={[
        {
          title: "Wyższa Wydajność",
          description: "Nasze tonery gwarantują większą liczbę wydruków przy zachowaniu najwyższej ostrości.",
          imageSrc: "http://img.b2bpic.net/free-photo/high-angle-colored-paint-cups_23-2148591234.jpg",
        },
        {
          title: "Szybka Logistyka",
          description: "Sprawnie realizujemy zamówienia, aby Twoje biuro nigdy nie przestało pracować.",
          imageSrc: "http://img.b2bpic.net/free-photo/closeup-factory-worker-white-lab-suit-latex-gloves-sitting-chair-installing-leds-tv-set-with-soldering-iron_645730-595.jpg",
        },
        {
          title: "Ekologiczne Podejście",
          description: "Redukujemy odpady elektroniczne dzięki zaawansowanej technologii regeneracji.",
          imageSrc: "http://img.b2bpic.net/free-vector/flat-design-eco-friendly-labels_23-2149202686.jpg",
        },
      ]}
      title="Dlaczego ECO Stampa?"
      description="Dostarczamy rozwiązania, które przewyższają standardy rynkowe w wydajności i ekonomii."
    />
  </div>

  <div id="about" data-section="about">
      <MetricSplitMediaAbout
      useInvertedBackground={false}
      title="Eksperci w Regeneracji"
      description="Z ponad 10-letnim doświadczeniem, ECO Stampa jest zaufanym partnerem dla małych i dużych przedsiębiorstw w zakresie materiałów eksploatacyjnych."
      metrics={[
        {
          value: "10k+",
          title: "Zadowolonych Klientów",
        },
        {
          value: "50k+",
          title: "Zregenerowanych Tonerów",
        },
        {
          value: "100%",
          title: "Kontroli Jakości",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/engineering-team-working-together-data-center-with-ai-tech_482257-126290.jpg"
      mediaAnimation="slide-up"
      metricsAnimation="slide-up"
    />
  </div>

  <div id="products" data-section="products">
      <ProductCardThree
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={false}
      products={[
        {
          id: "1",
          name: "ECO LaserJet Toner",
          price: "149,00 PLN",
          imageSrc: "http://img.b2bpic.net/free-photo/still-life-cmyk-toners-assortment_23-2149120691.jpg",
        },
        {
          id: "2",
          name: "Premium Ink Tank",
          price: "89,00 PLN",
          imageSrc: "http://img.b2bpic.net/free-photo/colorful-paint-drops_53876-95004.jpg",
        },
        {
          id: "3",
          name: "Durable Drum Unit",
          price: "219,00 PLN",
          imageSrc: "http://img.b2bpic.net/free-photo/still-life-cmyk-toners-composition_23-2149120700.jpg",
        },
        {
          id: "4",
          name: "Bulk Office Kit",
          price: "499,00 PLN",
          imageSrc: "http://img.b2bpic.net/free-photo/woman-talking-phone-work-printer_23-2149457029.jpg",
        },
        {
          id: "5",
          name: "Tech Maintenance",
          price: "59,00 PLN",
          imageSrc: "http://img.b2bpic.net/free-photo/professional-opens-topcase-small-personal-computer-before-upgraiding-memory-wide-angle-view_346278-1212.jpg",
        },
        {
          id: "6",
          name: "Eco LaserJet Pro",
          price: "189,00 PLN",
          imageSrc: "http://img.b2bpic.net/free-photo/woman-work-office-using-printer_23-2149456921.jpg",
        },
      ]}
      title="Nasze Produkty"
      description="Najwyższej jakości tusze i tonery do wszystkich popularnych marek drukarek."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardSeven
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      metrics={[
        {
          id: "m1",
          value: "40%",
          title: "Oszczędności budżetu",
          items: [
            "Niskie koszty eksploatacji",
            "Brak ukrytych opłat",
          ],
        },
        {
          id: "m2",
          value: "24h",
          title: "Czas reakcji",
          items: [
            "Ekspresowa dostawa",
            "Pełne wsparcie techniczne",
          ],
        },
        {
          id: "m3",
          value: "99.9%",
          title: "Niezawodność",
          items: [
            "Testy wytrzymałościowe",
            "Certyfikaty jakości",
          ],
        },
      ]}
      title="Nasze Osiągnięcia"
      description="Liczby, które potwierdzają nasze zaangażowanie w jakość i ekologię."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardFive
      textboxLayout="default"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "t1",
          name: "Anna Kowalska",
          date: "12.03.2024",
          title: "Dyrektor IT",
          quote: "Jakość tonerów ECO Stampa jest porównywalna z oryginałami, a koszty spadły o połowę.",
          tag: "Biuro",
          avatarSrc: "http://img.b2bpic.net/free-photo/positive-middle-aged-business-leader-window_1262-5388.jpg",
          imageSrc: "http://img.b2bpic.net/free-photo/still-life-cmyk-toners-assortment_23-2149120687.jpg?_wi=2",
          imageAlt: "business professional portrait office",
        },
        {
          id: "t2",
          name: "Marek Nowak",
          date: "15.02.2024",
          title: "Manager Operacyjny",
          quote: "Profesjonalna obsługa i zawsze terminowe dostawy. Polecam każdemu.",
          tag: "Logistyka",
          avatarSrc: "http://img.b2bpic.net/free-photo/bearded-man-red-tie-shirt-wearing-glasses-looking-camera-smiling-presenting-copy-space-with-arm-his-handstanding-orange-background_141793-110723.jpg",
          imageSrc: "http://img.b2bpic.net/free-photo/women-work-office-using-printer_23-2149457013.jpg?_wi=2",
          imageAlt: "business professional portrait office",
        },
        {
          id: "t3",
          name: "Ewa Zielińska",
          date: "05.01.2024",
          title: "Grafik",
          quote: "Perfekcyjne odwzorowanie kolorów w moich wydrukach. ECO Stampa to najlepszy wybór.",
          tag: "Design",
          avatarSrc: "http://img.b2bpic.net/free-photo/happy-smiling-businesswoman-looking-camera-with-arms-crossed-portrait_1163-4337.jpg",
          imageSrc: "http://img.b2bpic.net/free-photo/futuristic-representation-water-home-architecture_23-2151048190.jpg?_wi=2",
          imageAlt: "business professional portrait office",
        },
        {
          id: "t4",
          name: "Piotr Wiśniewski",
          date: "20.12.2023",
          title: "Właściciel Firmy",
          quote: "Ekologia połączona z oszczędnością to model idealny dla mojego biznesu.",
          tag: "Biznes",
          avatarSrc: "http://img.b2bpic.net/free-photo/male-artist-painting-studio-with-watercolors_23-2149908447.jpg",
          imageSrc: "http://img.b2bpic.net/free-photo/women-work-office-using-printer_23-2149457015.jpg?_wi=2",
          imageAlt: "business professional portrait office",
        },
        {
          id: "t5",
          name: "Kasia Lewandowska",
          date: "10.11.2023",
          title: "Księgowa",
          quote: "Dzięki ECO Stampa nie martwię się już o zapasy tonerów w naszym biurze.",
          tag: "Administracja",
          avatarSrc: "http://img.b2bpic.net/free-photo/young-man-using-portable-notebook-cafe-sitting-table-by-window-typing-something-frowning_343059-118.jpg",
          imageSrc: "http://img.b2bpic.net/free-photo/still-life-cmyk-toners-assortment_23-2149120697.jpg?_wi=2",
          imageAlt: "business professional portrait office",
        },
      ]}
      title="Opinie naszych partnerów"
      description="Sprawdź, co mówią o nas klienci, którzy zdecydowali się na regenerację ECO Stampa."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqBase
      textboxLayout="default"
      useInvertedBackground={false}
      faqs={[
        {
          id: "f1",
          title: "Czy regenerowane tonery niszczą drukarkę?",
          content: "Nie, nasze tonery są testowane zgodnie ze standardami producentów urządzeń drukujących.",
        },
        {
          id: "f2",
          title: "Ile trwa proces regeneracji?",
          content: "Zazwyczaj realizacja zamówienia trwa od 24 do 48 godzin od momentu dostarczenia pustych kaset.",
        },
        {
          id: "f3",
          title: "Czy dajecie gwarancję na produkty?",
          content: "Tak, udzielamy pełnej gwarancji na wszystkie nasze zregenerowane tonery i tusze.",
        },
      ]}
      title="Najczęstsze pytania"
      description="Znajdź odpowiedzi na pytania dotyczące naszej technologii i procesu regeneracji."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCTA
      useInvertedBackground={false}
      background={{
        variant: "sparkles-gradient",
      }}
      tag="Kontakt"
      title="Zacznijmy współpracę"
      description="Potrzebujesz wyceny lub masz pytania? Skontaktuj się z naszym zespołem ekspertów już dziś."
      buttons={[
        {
          text: "Wyślij wiadomość",
          href: "mailto:biuro@ecostampa.pl",
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterLogoReveal
      logoText="ECO Stampa"
      leftLink={{
        text: "Regulamin",
        href: "#",
      }}
      rightLink={{
        text: "Polityka Prywatności",
        href: "#",
      }}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
