#!/usr/bin/env python3
"""Genera la versión estática de la landing de Cada Menudo para GitHub Pages.

Lee el HTML renderido por la vista previa del proyecto (http://localhost:8080/)
y produce index.html + styles.css + assets/ listos para servir desde la raíz
del repositorio.

Uso:
    curl -sSL http://localhost:8080/ -o /tmp/landing-ssr.html
    python3 scripts/build-static-site.py
"""

import pathlib
import re
import sys

SSR = pathlib.Path("/tmp/landing-ssr.html")
OUT = pathlib.Path("/tmp/static-site")

TITLE = "Cada Menudo — Tu dinero más claro, tu vida más tranquila"
DESCRIPTION = (
    "Organiza tus finanzas personales y los gastos de tu negocio. Descubre Cada "
    "Menudo Personal y Business: dos espacios, una forma más clara de ver tu dinero."
)

MOBILE_NAV = """<nav class="mobile-nav" aria-label="Navegación móvil">
<a href="#personal">Personal</a>
<a href="#business">Business</a>
<a href="#como-funciona">Funciones</a>
<a href="#preguntas">Preguntas frecuentes</a>
<a href="#elige">Ver precio</a>
<a href="https://cadamenudo.com/login">Ingresar</a>
<a href="https://cadamenudo.com/register">Crear cuenta</a>
</nav>"""

SAVING_NOTE = (
    '<span class="saving-note" hidden'
    '><svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24"'
    ' fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"'
    ' stroke-linejoin="round" class="lucide lucide-check" aria-hidden="true">'
    '<path d="M20 6 9 17l-5-5"></path></svg> Ahorras $21.89 al año</span>'
)

SCRIPT = """<script>
(function () {
  var MONTHLY = "$5.99";
  var ANNUAL = "$49.99";
  var MONTHLY_NOTE = "Pago mensual de $5.99. Doce mensualidades suman $71.88.";
  var ANNUAL_NOTE = "Frente a $71.88 por 12 pagos mensuales.";

  var switchEl = document.querySelector(".billing-switch");
  var buttons = switchEl ? Array.prototype.slice.call(switchEl.querySelectorAll("button")) : [];
  var price = document.querySelector(".price-line strong");
  var period = document.querySelector(".price-line span");
  var explanation = document.querySelector(".price-explanation");
  var saving = document.querySelector(".saving-note");

  function setBilling(annual) {
    if (!price || !period || !explanation) return;
    buttons.forEach(function (button) {
      var isAnnual = button.textContent.indexOf("Anual") === 0;
      button.classList.toggle("active", isAnnual === annual);
      button.setAttribute("aria-pressed", isAnnual === annual ? "true" : "false");
    });
    price.textContent = annual ? ANNUAL : MONTHLY;
    period.textContent = annual ? "/año" : "/mes";
    explanation.textContent = annual ? ANNUAL_NOTE : MONTHLY_NOTE;
    if (saving) saving.hidden = !annual;
    try {
      history.replaceState(null, "", annual ? "?pago=anual" : "?pago=mensual");
    } catch (error) {}
  }

  buttons.forEach(function (button) {
    button.addEventListener("click", function () {
      setBilling(button.textContent.indexOf("Anual") === 0);
    });
  });

  setBilling(new URLSearchParams(window.location.search).get("pago") === "anual");

  var menuButton = document.querySelector(".mobile-menu");
  var mobileNav = document.querySelector(".mobile-nav");
  var iconMenu = menuButton ? menuButton.querySelector(".icon-menu") : null;
  var iconClose = menuButton ? menuButton.querySelector(".icon-close") : null;

  function setMenu(open) {
    if (!mobileNav || !menuButton) return;
    mobileNav.classList.toggle("is-open", open);
    menuButton.setAttribute("aria-expanded", open ? "true" : "false");
    menuButton.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
    if (iconMenu) iconMenu.style.display = open ? "none" : "";
    if (iconClose) iconClose.style.display = open ? "" : "none";
  }

  if (menuButton) {
    menuButton.addEventListener("click", function () {
      setMenu(!mobileNav.classList.contains("is-open"));
    });
  }
  if (mobileNav) {
    mobileNav.addEventListener("click", function (event) {
      if (event.target.closest("a")) setMenu(false);
    });
  }
  setMenu(false);
})();
</script>"""

STYLES_OVERRIDE = """<style>
.mobile-nav { display: none !important; }
.mobile-nav.is-open { display: grid !important; }
</style>"""


def build() -> str:
    if not SSR.exists():
        sys.exit("Falta /tmp/landing-ssr.html: descarga la vista previa con curl -sSL.")

    html = SSR.read_text(encoding="utf-8")

    start = html.index('<header class="site-header"')
    end = html.index("</footer>") + len("</footer>")
    body = html[start:end]

    body = re.sub(r' data-tsd-source="[^"]*"', "", body)
    body = re.sub(r"/__l5e/assets-v1/[^/\"]+/([^/\"]+)", r"assets/\1", body)

    body = body.replace("</div></header>", "</div>" + MOBILE_NAV + "</header>", 1)

    explanation_end = '<p class="price-explanation">Pago mensual de $5.99. Doce mensualidades suman $71.88.</p>'
    if explanation_end not in body:
        sys.exit("No se encontró el bloque de precio: revisa el HTML renderido.")
    body = body.replace(explanation_end, explanation_end + SAVING_NOTE, 1)

    close_icon = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-x icon-close" aria-hidden="true" style="display:none"><path d="M18 6 6 18"></path><path d="m6 6 12 12"></path></svg>'

    def add_close_icon(match):
        inner = match.group(2).replace(
            'class="lucide lucide-menu"', 'class="lucide lucide-menu icon-menu"', 1
        )
        return match.group(1) + inner + close_icon + match.group(3)

    body, added = re.subn(
        r'(<button class="mobile-menu"[^>]*>)(.*?)(</button>)',
        add_close_icon,
        body,
        count=1,
        flags=re.S,
    )
    if added != 1:
        sys.exit("No se encontró el botón del menú móvil.")

    return (
        "<!DOCTYPE html>\n"
        '<html lang="es">\n'
        "<head>\n"
        '<meta charset="utf-8"/>\n'
        '<meta name="viewport" content="width=device-width, initial-scale=1"/>\n'
        f"<title>{TITLE}</title>\n"
        f'<meta name="description" content="{DESCRIPTION}"/>\n'
        '<meta name="author" content="Cada Menudo"/>\n'
        f'<meta property="og:title" content="{TITLE}"/>\n'
        f'<meta property="og:description" content="{DESCRIPTION}"/>\n'
        '<meta property="og:type" content="website"/>\n'
        '<meta name="twitter:card" content="summary_large_image"/>\n'
        '<link rel="icon" href="assets/cada-menudo-logo.png" type="image/png"/>\n'
        '<link rel="preconnect" href="https://fonts.googleapis.com"/>\n'
        '<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="anonymous"/>\n'
        '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;450;500;550;600;650;700&amp;family=Manrope:wght@400;500;600;650;700;750;800&amp;display=swap"/>\n'
        '<link rel="stylesheet" href="styles.css"/>\n'
        f"{STYLES_OVERRIDE}\n"
        "</head>\n"
        "<body>\n"
        f"{body}\n"
        f"{SCRIPT}\n"
        "</body>\n"
        "</html>\n"
    )


if __name__ == "__main__":
    OUT.mkdir(parents=True, exist_ok=True)
    page = build()
    (OUT / "index.html").write_text(page, encoding="utf-8")
    print(f"index.html generado: {len(page.encode('utf-8'))} bytes")
