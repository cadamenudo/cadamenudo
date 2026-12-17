import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Wallet,
  BriefcaseBusiness,
  Target,
  ChartNoAxesCombined,
  ReceiptText,
  FolderOpen,
  Users,
  FileCheck2,
  Menu,
  X,
  Sparkles,
  Plus,
  CircleCheck,
  Monitor,
  Smartphone,
} from "lucide-react";
import { PRICING, annualComparison, billingFromSearch, priceLabel } from "@/lib/pricing";
import logo from "@/assets/cada-menudo-logo.png.asset.json";
import personalScreenshot from "@/assets/cada-menudo-personal.webp.asset.json";
import businessScreenshot from "@/assets/cada-menudo-business.webp.asset.json";

const REGISTER_URL = "https://cadamenudo.com/register";
const LOGIN_URL = "https://cadamenudo.com/login";

const title = "Cada Menudo — Tu dinero más claro, tu vida más tranquila";
const description =
  "Organiza tus finanzas personales y los gastos de tu negocio. Descubre Cada Menudo Personal y Business: dos espacios, una forma más clara de ver tu dinero.";
export const Route = createFileRoute("/")({
  validateSearch: (search: Record<string, unknown>): { espacio?: string; pago?: string } => ({
    ...(typeof search["espacio"] === "string" ? { espacio: search["espacio"] } : {}),
    pago: billingFromSearch(search),
  }),
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: SalesPage,
});
function SalesPage() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const annual = search.pago === "anual";
  const comparison = annualComparison();
  const setBilling = (value: string) => {
    void navigate({ to: ".", search: (prev) => ({ ...prev, pago: value }), resetScroll: false });
  };
  const [menuOpen, setMenuOpen] = useState(false);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    setReady(true);
  }, []);
  return (
    <div className="sales-page">
      <header className="site-header">
        <div className="header-inner">
          <a href="#inicio" className="brand" aria-label="Cada Menudo, inicio">
            <img src={logo.url} alt="" width="42" height="42" fetchPriority="high" />
            <span>
              cada menudo<span className="brand-dot">.</span>
            </span>
          </a>
          <nav className="desktop-nav" aria-label="Navegación principal">
            <a href="#personal">Personal</a>
            <a href="#business">Business</a>
            <a href="#como-funciona">Funciones</a>
            <a href="#elige">Precio</a>
            <a href="#preguntas">Preguntas frecuentes</a>
          </nav>
          <div className="header-actions">
            <a href={LOGIN_URL} className="login-link">
              Ingresar
            </a>
            <a className="button primary header-cta" href={REGISTER_URL}>
              Crear cuenta <ArrowUpRight size={16} />
            </a>
          </div>
          <button
            className="mobile-menu"
            aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
        {menuOpen && (
          <nav className="mobile-nav" aria-label="Navegación móvil">
            {[
              ["Personal", "personal"],
              ["Business", "business"],
              ["Funciones", "como-funciona"],
              ["Preguntas frecuentes", "preguntas"],
              ["Ver precio", "elige"],
            ].map(([text, id]) => (
              <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)}>
                {text}
              </a>
            ))}
            <a href={LOGIN_URL}>Ingresar</a>
            <a href={REGISTER_URL}>Crear cuenta</a>
          </nav>
        )}
      </header>
      <main id="inicio" data-testid={ready ? "sales-ready" : "sales-loading"}>
        <section className="hero section-container">
          <div className="hero-copy">
            <span className="eyebrow">DOS ESPACIOS, UNA SOLA CUENTA</span>
            <h1>
              Tu dinero, <span>más claro.</span>
              <br />
              Tu vida, más tranquila.
            </h1>
            <p>
              Con Cada Menudo tienes Personal y Business.
              <br className="desktop-break" /> Usa uno, el otro o ambos, según lo que necesites.
              <br className="desktop-break" /> Tu vida y tu negocio, cada uno en su espacio.
            </p>
            <div className="hero-actions">
              <a href={REGISTER_URL} className="button primary">
                Probar 14 días gratis <ArrowRight size={17} />
              </a>
              <a href="#como-funciona" className="text-link">
                Ver funciones <ArrowUpRight size={16} />
              </a>
            </div>
            <div className="hero-reassurance">
              <span>
                <Check size={14} /> Finanzas sin complicaciones
              </span>
              <span>
                <Check size={14} /> 14 días sin cargos
              </span>
            </div>
          </div>
        </section>
        <section className="benefit-strip" aria-label="Beneficios">
          <div className="section-container strip-inner">
            <div>
              <span className="strip-icon">
                <Wallet size={20} />
              </span>
              <p>
                <b>Entiende tu dinero</b>
                <span>Deja de adivinar a dónde se va.</span>
              </p>
            </div>
            <div>
              <span className="strip-icon">
                <Target size={20} />
              </span>
              <p>
                <b>Avanza hacia tus metas</b>
                <span>Dale intención a cada menudo.</span>
              </p>
            </div>
            <div>
              <span className="strip-icon">
                <BriefcaseBusiness size={20} />
              </span>
              <p>
                <b>Separa vida y negocio</b>
                <span>Un espacio para cada cosa.</span>
              </p>
            </div>
          </div>
        </section>
        <section id="como-funciona" className="products-section section-container">
          <div className="section-heading">
            <span className="eyebrow">DOS ESPACIOS. MÁS CLARIDAD.</span>
            <h2>
              Para tu vida. Para tu negocio.
              <br />
              <span>Para lo que viene.</span>
            </h2>
            <p>
              Personal y Business están incluidos en tu cuenta.
              <br />
              Tú decides cuál usar: uno, el otro o ambos.
            </p>
          </div>
          <div className="product-grid">
            {[
              {
                name: "Personal",
                className: "personal-card",
                screenshot: personalScreenshot,
                title: "Haz espacio para lo que te importa.",
                description:
                  "Conoce lo que entra, lo que sale y lo que puedes guardar. Que tus planes no se queden solo en planes.",
                audience: "PARA TI",
                action: "Quiero ordenar mi dinero",
                icon: Wallet,
                anchor: "personal",
                features: [
                  {
                    icon: ChartNoAxesCombined,
                    title: "Ingresos, gastos y ahorro",
                    text: "Consulta lo que entra, lo que sale y lo que guardas, sin perder de vista tu mes.",
                  },
                  {
                    icon: Wallet,
                    title: "Presupuestos por categoría",
                    text: "Organiza cuánto destinas a cada categoría y revisa tus gastos con intención.",
                  },
                  {
                    icon: Target,
                    title: "Metas de ahorro",
                    text: "Dale un propósito a tu ahorro y consulta cómo avanzas hacia lo que te importa.",
                  },
                  {
                    icon: Users,
                    title: "Finanzas en familia",
                    text: "Organiza a las personas de tu familia y consulta sus movimientos en un mismo espacio.",
                  },
                ],
              },
              {
                name: "Business",
                className: "business-card",
                screenshot: businessScreenshot,
                title: "Menos desorden. Más negocio.",
                description:
                  "Gastos registrados, recibos en su lugar y la información organizada para tu contador. Enfócate en lo que haces mejor.",
                audience: "PARA TU NEGOCIO",
                action: "Quiero organizar mi negocio",
                icon: BriefcaseBusiness,
                anchor: "business",
                features: [
                  {
                    icon: ReceiptText,
                    title: "Registro de gastos",
                    text: "Registra y clasifica los gastos de tu negocio para saber en qué estás invirtiendo.",
                  },
                  {
                    icon: FolderOpen,
                    title: "Recibos y facturas",
                    text: "Mantén los comprobantes junto a cada gasto para encontrar la información en su lugar.",
                  },
                  {
                    icon: BriefcaseBusiness,
                    title: "Por negocio y período",
                    text: "Revisa los gastos del negocio y del período que necesitas, sin mezclar la información.",
                  },
                  {
                    icon: FileCheck2,
                    title: "Entrega al contador",
                    text: "Prepara un paquete con el resumen y los archivos adjuntos para compartirlo con tu contador.",
                  },
                ],
              },
            ].map((product) => (
              <article
                id={product.anchor}
                key={product.name}
                className={`product-card ${product.className}`}
                aria-label={`Cada Menudo ${product.name}`}
              >
                <div className="product-label">
                  <product.icon size={17} aria-hidden="true" /> CADA MENUDO{" "}
                  {product.name.toUpperCase()} <span>{product.audience}</span>
                </div>
                <h3>{product.title}</h3>
                <p>{product.description}</p>
                <div className="product-screenshot">
                  <img
                    src={product.screenshot.url}
                    alt={`Pantalla de inicio real de Cada Menudo ${product.name}`}
                    width={886}
                    height={1598}
                    loading="lazy"
                  />
                </div>
                <div className="feature-list" aria-label={`Funciones de ${product.name}`}>
                  {product.features.map((feature) => (
                    <div className="feature-item" key={feature.title}>
                      <span className="feature-item-icon">
                        <feature.icon size={21} aria-hidden="true" />
                      </span>
                      <div>
                        <h4>{feature.title}</h4>
                        <p>{feature.text}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <a href={REGISTER_URL} className="product-link">
                  {product.action} <ArrowRight size={17} aria-hidden="true" />
                </a>
              </article>
            ))}
          </div>
        </section>
        <section id="elige" className="pricing-section section-container">
          <div className="section-heading">
            <span className="eyebrow">CLARO DESDE EL PRIMER DÍA</span>
            <h2>
              Un solo precio.
              <br />
              <span>Ambos espacios incluidos.</span>
            </h2>
            <p>
              Prueba gratis Cada Menudo durante {PRICING.trialDays} días.
              <br />
              Acceso completo a todas sus funciones. Sin cargos durante la prueba.
            </p>
          </div>
          <div className="billing-switch" role="group" aria-label="Frecuencia del pago">
            <button
              aria-pressed={!annual}
              className={!annual ? "active" : ""}
              onClick={() => setBilling("mensual")}
            >
              Mensual
            </button>
            <button
              aria-pressed={annual}
              className={annual ? "active" : ""}
              onClick={() => setBilling("anual")}
            >
              Anual <span>Ahorra ~{comparison.savingsPercent}%</span>
            </button>
          </div>
          <div className="pricing-card">
            <div className="price-details">
              <span className="trial-pill">
                <Sparkles size={13} /> {PRICING.trialDays} DÍAS GRATIS
              </span>
              <h3>Cada Menudo</h3>
              <p>Un comienzo más claro para tu dinero.</p>
              <div className="price-line">
                <strong>{priceLabel(annual ? PRICING.annualCents : PRICING.monthlyCents)}</strong>
                <span>/{annual ? "año" : "mes"}</span>
              </div>
              <p className="price-explanation">
                {annual
                  ? `Frente a ${priceLabel(comparison.twelveMonthsCents)} por 12 pagos mensuales.`
                  : "Pago mensual de $5.99. Doce mensualidades suman $71.88."}
              </p>
              {annual && (
                <span className="saving-note">
                  <Check size={14} /> Ahorras {priceLabel(comparison.savingsCents)} al año
                </span>
              )}
            </div>
            <div className="includes-panel">
              <h4>Tu primer paso incluye</h4>
              <ul>
                <li>
                  <CircleCheck size={17} /> Personal y Business en una sola cuenta
                </li>
                <li>
                  <CircleCheck size={17} /> Prueba gratuita para nuevos usuarios
                </li>
                <li>
                  <CircleCheck size={17} /> Acceso completo a todas las funciones
                </li>
                <li>
                  <CircleCheck size={17} /> Ningún cargo durante los 14 días
                </li>
                <li>
                  <CircleCheck size={17} /> Disponible en web, Google Play y App Store
                </li>
              </ul>
              <a className="button primary" href={REGISTER_URL}>
                Crear cuenta y probar 14 días <ArrowRight size={17} />
              </a>
              <p className="includes-note">14 días gratis. Sin cargos durante la prueba.</p>
            </div>
          </div>
          <div className="platforms" aria-label="Plataformas disponibles">
            <span>CONTIGO, DONDE ESTÉS</span>
            <div>
              <a href={LOGIN_URL}>
                <Monitor size={17} /> Web app <ArrowUpRight size={12} />
              </a>
              <a
                href="https://play.google.com/store/apps/details?hl=es&id=com.cadamenudo.app"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Smartphone size={17} /> Google Play <ArrowUpRight size={12} />
              </a>
              <a
                href="https://apps.apple.com/us/app/cada-menudo/id6760832577"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Smartphone size={17} /> App Store <ArrowUpRight size={12} />
              </a>
            </div>
          </div>
        </section>
        <section id="preguntas" className="faq-section section-container">
          <div>
            <span className="eyebrow">SIN LETRA PEQUEÑA</span>
            <h2>
              Un poco más
              <br />
              de claridad.
            </h2>
            <p>
              Respuestas para dar
              <br />
              el primer paso.
            </p>
          </div>
          <div className="faq-list">
            {[
              {
                q: "¿Tengo que elegir entre Personal y Business?",
                a: "No. Tu cuenta incluye ambos espacios por un solo precio. Puedes usar Personal, Business o ambos, según lo que más te convenga.",
              },
              {
                q: "¿Cuál es la diferencia entre Personal y Business?",
                a: "Personal te ayuda a organizar ingresos, gastos, presupuestos, metas de ahorro y finanzas familiares. Business está enfocado en los gastos de tu negocio, sus recibos y la preparación de información para tu contador.",
              },
              {
                q: "¿Necesito conocimientos de contabilidad?",
                a: "No necesitas ser experto para registrar tus movimientos y revisar su organización. Business te ayuda a preparar información para tu contador, pero no sustituye su asesoría profesional.",
              },
              {
                q: "¿Puedo organizar las finanzas de mi familia?",
                a: "Cada Menudo Personal cuenta con un espacio para la familia, donde puedes organizar a las personas que participan y consultar sus movimientos.",
              },
              {
                q: "¿Cómo funciona la prueba gratuita?",
                a: "Todos los nuevos usuarios reciben 14 días gratis con acceso completo a todas las funciones. No se realiza ningún cargo durante ese período. Después, Cada Menudo cuesta $5.99 al mes o $49.99 al año.",
              },
              {
                q: "¿Business reemplaza a mi contador?",
                a: "No. Business organiza tus gastos y comprobantes y permite preparar un paquete con el resumen y los archivos adjuntos para compartirlo con tu contador.",
              },
            ].map(({ q, a }) => (
              <details key={q}>
                <summary>
                  {q}
                  <Plus size={17} />
                </summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </section>
        <section className="closing-section section-container">
          <span className="closing-mark">
            <img src={logo.url} alt="" loading="lazy" />
          </span>
          <div>
            <h2>
              Los grandes cambios
              <br />
              empiezan con cada menudo.
            </h2>
            <p>Dale a tu dinero un lugar. Y a tus planes, un comienzo.</p>
          </div>
          <a href={REGISTER_URL} className="button primary">
            Probar 14 días gratis <ArrowUpRight size={17} />
          </a>
        </section>
      </main>
      <footer className="site-footer section-container">
        <a href="#inicio" className="brand">
          <img src={logo.url} alt="" loading="lazy" />
          <span>
            cada menudo<span className="brand-dot">.</span>
          </span>
        </a>
        <p>Más claridad. Menos complicaciones.</p>
        <nav aria-label="Navegación del pie">
          <a href="#personal">Personal</a>
          <a href="#business">Business</a>
          <a href="#preguntas">Preguntas frecuentes</a>
        </nav>
        <div className="footer-legal" aria-label="Documentos legales pendientes">
          <span>Términos y condiciones</span>
          <span>Política de privacidad</span>
          <small>Documentos disponibles próximamente.</small>
        </div>
        <span className="copyright">© 2026 Cada Menudo</span>
      </footer>
    </div>
  );
}
