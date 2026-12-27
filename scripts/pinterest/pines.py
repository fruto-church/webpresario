#!/usr/bin/env python3
"""Pines diarios para Pinterest (prueba de 90 días).

Lee los artículos del propio repositorio (Markdown con frontmatter o HTML estático),
dibuja una imagen vertical de 1000x1500 por artículo y escribe un feed RSS por tablero.
Pinterest lee esos feeds una vez al día («Auto-publish» en la cuenta de empresa) y crea
los pines solo. Nadie tiene que publicar a mano.

Ritmo (configurable en config.json):
- primer día: «semilla» artículos (los más recientes de cada tablero, alternando);
- cada día después: hasta «por_dia» pines nuevos, en este orden:
  1) artículos publicados desde la última corrida (diseño A),
  2) segundo diseño (B) de artículos cuyo pin A cumplió «dias_variante_b» días,
  3) artículos anteriores que todavía no tienen pin (A), alternando tableros.
Cada enlace lleva UTM (utm_source=pinterest) para medirlo en Analytics.

Uso:
  python3 pines.py config.json                 # corrida diaria (escribe estado, imágenes y feeds)
  python3 pines.py config.json --hoy 2027-01-05  # simula otro día
  python3 pines.py config.json --muestra /tmp/x  # solo dibuja ejemplos para revisar
"""
from __future__ import annotations

import argparse
import datetime as dt
import glob
import html
import json
import os
import re
import sys
import unicodedata
from email.utils import format_datetime
from urllib.parse import urlencode
from xml.sax.saxutils import escape

from PIL import Image, ImageDraw, ImageFont

ANCHO, ALTO = 1000, 1500
AQUI = os.path.dirname(os.path.abspath(__file__))

TEXTOS = {
    "es": {"cta": "Lee la guía completa", "lista": "En esta guía", "etiqueta": "GUÍA PRÁCTICA"},
    "en": {"cta": "Read the full guide", "lista": "In this guide", "etiqueta": "PRACTICAL GUIDE"},
}

# ---------------------------------------------------------------- texto


_PERMITIDOS = set("–—‘’‚“”„«»…•·€¿¡")


def limpiar(texto: str) -> str:
    """Quita marcas de Markdown/HTML, emojis y caracteres que la fuente no tiene."""
    if not texto:
        return ""
    t = html.unescape(texto)
    t = re.sub(r"<[^>]+>", "", t)
    t = re.sub(r"!\[[^\]]*\]\([^)]*\)", "", t)
    t = re.sub(r"\[([^\]]+)\]\([^)]*\)", r"\1", t)
    t = re.sub(r"[*_`#>]+", "", t)
    t = unicodedata.normalize("NFC", t)
    t = "".join(c for c in t if ord(c) < 0x2000 or c in _PERMITIDOS)
    t = re.sub(r"\s+", " ", t).strip()
    return t


def quitar_marca(titulo: str, marcas: list[str]) -> str:
    for m in marcas:
        titulo = re.sub(r"\s*[|·—–-]\s*" + re.escape(m) + r"\s*$", "", titulo, flags=re.I)
    return titulo.strip()


def recortar(texto: str, maximo: int) -> str:
    if len(texto) <= maximo:
        return texto
    corte = texto[: maximo - 1]
    if " " in corte:
        corte = corte[: corte.rfind(" ")]
    return corte.rstrip(" ,;:.—–-") + "…"


_H2_GENERICOS = re.compile(
    r"^(en esta gu[ií]a|qu[eé] vas a (aprender|encontrar)|[ií]ndice|contenido|resumen|conclusi[oó]n(es)?|"
    r"preguntas frecuentes|faq|fuentes|referencias|art[ií]culos relacionados|lee tambi[eé]n|sigue leyendo|"
    r"in this guide|table of contents|summary|conclusion|frequently asked questions|sources|references|related)\b",
    re.I,
)


def limpiar_h2(texto: str) -> str:
    t = limpiar(texto)
    t = re.sub(r"^(paso\s+)?\d+[.):]\s*", "", t, flags=re.I)
    t = t.strip(" :")
    return "" if _H2_GENERICOS.match(t) else t


# ---------------------------------------------------------------- artículos


def _valor_yaml(v: str):
    v = v.strip()
    if v.startswith('"') and v.endswith('"') and len(v) >= 2:
        return v[1:-1].replace('\\"', '"').replace("\\\\", "\\")
    if v.startswith("'") and v.endswith("'") and len(v) >= 2:
        return v[1:-1].replace("''", "'")
    if v.lower() in ("true", "false"):
        return v.lower() == "true"
    return v


def leer_md(ruta: str) -> tuple[dict, str]:
    with open(ruta, encoding="utf-8") as f:
        txt = f.read()
    meta: dict = {}
    cuerpo = txt
    m = re.match(r"^---\s*\n(.*?)\n---\s*\n", txt, flags=re.S)
    if m:
        cuerpo = txt[m.end():]
        for linea in m.group(1).splitlines():
            mm = re.match(r"^([A-Za-z_][\w-]*):\s*(.*)$", linea)
            if mm and mm.group(2).strip() and not mm.group(2).strip().startswith(("[", "{", "|", ">")):
                meta[mm.group(1)] = _valor_yaml(mm.group(2))
    return meta, cuerpo


def h2_de_md(cuerpo: str) -> list[str]:
    return [limpiar_h2(x) for x in re.findall(r"^##\s+(.+)$", cuerpo, flags=re.M)]


def articulos_md(fuente: dict, base: str) -> list[dict]:
    salida = []
    for ruta in sorted(glob.glob(os.path.join(base, fuente["glob"]))):
        nombre = os.path.basename(ruta)
        if nombre.startswith("_") or nombre.lower().startswith("readme"):
            continue
        meta, cuerpo = leer_md(ruta)
        if meta.get("draft") is True or meta.get("borrador") is True:
            continue
        if not _pasa_filtros(meta, fuente):
            continue
        slug = meta.get("slug") or re.sub(r"\.(md|mdx)$", "", nombre)
        titulo = limpiar(meta.get("titulo") or meta.get("title") or slug)
        if not titulo:
            continue
        fecha = str(meta.get("fecha") or meta.get("date") or meta.get("pubDate") or meta.get("updated") or "")[:10]
        salida.append({
            "url": fuente["url"].format(slug=slug),
            "slug": slug,
            "titulo": titulo,
            "descripcion": limpiar(meta.get("descripcion") or meta.get("description") or ""),
            "fecha": fecha,
            "h2": [h for h in h2_de_md(cuerpo) if h],
            "campos": {k: v for k, v in meta.items() if isinstance(v, (str, bool))},
        })
    return salida


def articulos_html(fuente: dict, base: str, marcas: list[str]) -> list[dict]:
    salida = []
    excluir = set(fuente.get("excluir", []))
    for ruta in sorted(glob.glob(os.path.join(base, fuente["glob"]))):
        nombre = os.path.basename(ruta)
        if nombre in excluir:
            continue
        with open(ruta, encoding="utf-8", errors="ignore") as f:
            txt = f.read()
        if re.search(r'<meta[^>]+name="robots"[^>]+noindex', txt, flags=re.I):
            continue
        def meta_nombre(n):
            m = re.search(r'<meta[^>]+(?:name|property)="' + re.escape(n) + r'"[^>]+content="([^"]*)"', txt, flags=re.I)
            if not m:
                m = re.search(r'<meta[^>]+content="([^"]*)"[^>]+(?:name|property)="' + re.escape(n) + r'"', txt, flags=re.I)
            return m.group(1) if m else ""
        mt = re.search(r"<title>(.*?)</title>", txt, flags=re.S | re.I)
        titulo = quitar_marca(limpiar(mt.group(1) if mt else ""), marcas)
        if not titulo:
            continue
        mc = re.search(r'<link[^>]+rel="canonical"[^>]+href="([^"]+)"', txt, flags=re.I)
        slug = re.sub(r"\.html$", "", nombre)
        url = mc.group(1) if mc else fuente["url"].format(slug=slug, archivo=nombre)
        ml = re.search(r"<html[^>]+lang=\"([a-zA-Z-]+)\"", txt)
        fecha = (meta_nombre("article:published_time") or "")[:10]
        if not fecha:
            md = re.search(r'"datePublished"\s*:\s*"([0-9-]{10})', txt)
            fecha = md.group(1) if md else ""
        h2 = [limpiar_h2(x) for x in re.findall(r"<h2[^>]*>(.*?)</h2>", txt, flags=re.S | re.I)]
        campos = {"lang": (ml.group(1).split("-")[0].lower() if ml else "")}
        if not _pasa_filtros(campos, fuente):
            continue
        salida.append({
            "url": url,
            "slug": slug,
            "titulo": titulo,
            "descripcion": limpiar(meta_nombre("description")),
            "fecha": fecha,
            "h2": [h for h in h2 if h],
            "campos": campos,
        })
    return salida


def _pasa_filtros(campos: dict, fuente: dict) -> bool:
    for campo, valores in (fuente.get("solo") or {}).items():
        if str(campos.get(campo, "")) not in valores:
            return False
    for campo, valores in (fuente.get("excluir_campos") or {}).items():
        if str(campos.get(campo, "")) in valores:
            return False
    return True


def tablero_de(art: dict, tableros: list[dict]) -> str:
    for t in tableros:
        regla = t.get("si")
        if not regla:
            return t["id"]
        if "url" in regla and re.search(regla["url"], art["url"]):
            return t["id"]
        if "campo" in regla and str(art["campos"].get(regla["campo"], "")) in regla["valores"]:
            return t["id"]
    return tableros[-1]["id"]


def recolectar(cfg: dict, base: str) -> list[dict]:
    marcas = cfg.get("quitar_del_titulo", [])
    todos: dict[str, dict] = {}
    for fuente in cfg["fuentes"]:
        lista = articulos_md(fuente, base) if fuente["tipo"] == "md" else articulos_html(fuente, base, marcas)
        etiquetas = {t["id"]: t.get("etiqueta") for t in cfg["tableros"]}
        for a in lista:
            a["tablero"] = fuente.get("tablero") or tablero_de(a, cfg["tableros"])
            a["etiqueta"] = etiquetas.get(a["tablero"])
            todos[a["url"]] = a
    return list(todos.values())


# ---------------------------------------------------------------- dibujo


def _fuente(peso: str, tam: int) -> ImageFont.FreeTypeFont:
    return ImageFont.truetype(os.path.join(AQUI, "fuentes", f"Poppins-{peso}.ttf"), tam)


def _hex(c: str) -> tuple[int, int, int]:
    c = c.lstrip("#")
    return tuple(int(c[i:i + 2], 16) for i in (0, 2, 4))


def _mezcla(a, b, t: float):
    return tuple(round(x + (y - x) * t) for x, y in zip(a, b))


def _envolver(draw, texto: str, fuente, ancho: int) -> list[str]:
    palabras, lineas, actual = texto.split(), [], ""
    for p in palabras:
        prueba = (actual + " " + p).strip()
        if draw.textlength(prueba, font=fuente) <= ancho or not actual:
            actual = prueba
        else:
            lineas.append(actual)
            actual = p
    if actual:
        lineas.append(actual)
    return lineas


def _envolver_max(draw, texto: str, fuente, ancho: int, max_lineas: int) -> list[str]:
    lineas = _envolver(draw, texto, fuente, ancho)
    if len(lineas) <= max_lineas:
        return lineas
    lineas = lineas[:max_lineas]
    ultima = lineas[-1]
    while ultima and draw.textlength(ultima + "…", font=fuente) > ancho:
        ultima = ultima[: ultima.rfind(" ")] if " " in ultima else ultima[:-1]
    lineas[-1] = ultima.rstrip(" ,;:.—–-") + "…"
    return lineas


def _ajustar(draw, texto, peso, ancho, max_lineas, grande, chico):
    for tam in range(grande, chico - 1, -2):
        f = _fuente(peso, tam)
        lineas = _envolver(draw, texto, f, ancho)
        if len(lineas) <= max_lineas:
            return f, lineas, tam
    f = _fuente(peso, chico)
    lineas = _envolver(draw, recortar(texto, 120), f, ancho)[:max_lineas]
    return f, lineas, chico


def _flecha(draw, x, y, tam, color):
    draw.line([(x, y), (x + tam, y)], fill=color, width=max(4, tam // 7))
    draw.polygon([(x + tam + 4, y), (x + tam - tam * 0.42, y - tam * 0.36), (x + tam - tam * 0.42, y + tam * 0.36)], fill=color)


def _pastilla(draw, x, y, texto, fuente, fondo, color, borde=None):
    w = draw.textlength(texto, font=fuente)
    alto = fuente.size + 26
    draw.rounded_rectangle([x, y, x + w + 44, y + alto], radius=alto // 2, fill=fondo, outline=borde, width=3 if borde else 0)
    draw.text((x + 22, y + alto / 2), texto, font=fuente, fill=color, anchor="lm")
    return y + alto


def dibujar_a(art: dict, cfg: dict) -> Image.Image:
    """Diseño oscuro: etiqueta, título grande, gancho y botón."""
    col = cfg["colores"]
    oscuro, acento, claro = _hex(col["oscuro"]), _hex(col["acento"]), _hex(col["claro"])
    txt_acento = _hex(col.get("texto_acento", "#ffffff"))
    tx = TEXTOS[cfg.get("idioma", "es")]
    img = Image.new("RGB", (ANCHO, ALTO), oscuro)
    capa = Image.new("RGBA", (ANCHO, ALTO), (0, 0, 0, 0))
    dc = ImageDraw.Draw(capa)
    dc.ellipse([790, -210, 1210, 210], fill=acento + (255,))
    dc.ellipse([-320, 1120, 300, 1740], fill=claro + (14,))
    img.paste(capa, (0, 0), capa)
    d = ImageDraw.Draw(img)
    m = 80
    _pastilla(d, m, 84, cfg["marca"].upper(), _fuente("SemiBold", 26), oscuro, claro, borde=_mezcla(oscuro, claro, 0.45))
    # medir bloque central
    ancho = ANCHO - 2 * m
    f_tit, lineas, tam = _ajustar(d, art["titulo"], "ExtraBold", ancho, 6, 100, 58)
    salto = round(tam * 1.14)
    f_g = _fuente("Medium", 38)
    gancho = recortar(art["descripcion"], 190)
    lin_g = _envolver_max(d, gancho, f_g, ancho, 5) if gancho else []
    arriba, abajo = 190, 1230

    def medir(n):
        return 74 + len(lineas) * salto + 34 + 12 + (56 + n * 56 if n else 0)

    while lin_g and medir(len(lin_g)) > abajo - arriba:
        lin_g = _envolver_max(d, gancho, f_g, ancho, len(lin_g) - 1) if len(lin_g) > 1 else []
    alto = medir(len(lin_g))
    y = max(arriba, arriba + (abajo - arriba - alto) // 2)
    d.text((m, y), art.get("etiqueta") or cfg.get("etiqueta") or tx["etiqueta"], font=_fuente("Bold", 32), fill=acento)
    y += 74
    for ln in lineas:
        d.text((m, y), ln, font=f_tit, fill=(255, 255, 255))
        y += salto
    y += 34
    d.rounded_rectangle([m, y, m + 130, y + 12], radius=6, fill=acento)
    y += 12 + 56
    for ln in lin_g:
        d.text((m, y), ln, font=f_g, fill=_mezcla(claro, oscuro, 0.16))
        y += 56
    by = 1268
    d.rounded_rectangle([m, by, ANCHO - m, by + 112], radius=56, fill=acento)
    d.text((m + 52, by + 56), tx["cta"], font=_fuente("Bold", 40), fill=txt_acento, anchor="lm")
    _flecha(d, ANCHO - m - 110, by + 56, 50, txt_acento)
    d.text((ANCHO / 2, 1430), cfg["dominio"], font=_fuente("SemiBold", 30), fill=_mezcla(claro, oscuro, 0.3), anchor="mm")
    return img


def dibujar_b(art: dict, cfg: dict) -> Image.Image:
    """Diseño claro tipo lista: título y los temas principales de la guía."""
    col = cfg["colores"]
    oscuro, acento, claro = _hex(col["oscuro"]), _hex(col["acento"]), _hex(col["claro"])
    txt_acento = _hex(col.get("texto_acento", "#ffffff"))
    tx = TEXTOS[cfg.get("idioma", "es")]
    img = Image.new("RGB", (ANCHO, ALTO), claro)
    d = ImageDraw.Draw(img)
    m = 76
    d.rectangle([0, 0, ANCHO, 150], fill=oscuro)
    d.text((m, 75), cfg["marca"].upper(), font=_fuente("SemiBold", 30), fill=claro, anchor="lm")
    d.text((ANCHO - m, 75), cfg["dominio"], font=_fuente("Medium", 26), fill=_mezcla(claro, oscuro, 0.35), anchor="rm")
    ancho = ANCHO - 2 * m
    f_tit, lineas, tam = _ajustar(d, art["titulo"], "ExtraBold", ancho, 5, 88, 54)
    salto = round(tam * 1.13)
    puntos = [h for h in art["h2"] if 8 <= len(h) <= 140]
    if len(puntos) < 3:
        frases = re.split(r"(?<=[.;:])\s+|,\s+(?=[a-záéíóúñ])", art["descripcion"])
        puntos = [p.strip(" .") for p in frases if len(p) > 12]
    f_p = _fuente("SemiBold", 38)
    bloques = []
    for p in puntos[:5]:
        lns = _envolver_max(d, p, f_p, ancho - 92, 2)
        bloques.append(lns)
    def alto_total(bs):
        return len(lineas) * salto + (60 + 64 + sum(52 * len(b) + 38 for b in bs) if bs else 0)
    arriba, abajo = 200, 1260
    while bloques and alto_total(bloques) > abajo - arriba:
        bloques.pop()
    y = arriba + max(0, (abajo - arriba - alto_total(bloques)) // 2)
    for ln in lineas:
        d.text((m, y), ln, font=f_tit, fill=oscuro)
        y += salto
    if bloques:
        y += 60
        d.text((m, y), tx["lista"].upper(), font=_fuente("Bold", 30), fill=acento)
        y += 64
        for lns in bloques:
            cy = y + 27
            d.ellipse([m, cy - 26, m + 52, cy + 26], fill=acento)
            d.line([(m + 14, cy + 1), (m + 23, cy + 11), (m + 39, cy - 10)], fill=txt_acento, width=6, joint="curve")
            for i, ln in enumerate(lns):
                d.text((m + 92, y + i * 52), ln, font=f_p, fill=_mezcla(oscuro, claro, 0.06))
            y += 52 * len(lns) + 38
    by = 1300
    d.rounded_rectangle([m, by, ANCHO - m, by + 116], radius=24, fill=oscuro)
    d.text((m + 48, by + 58), tx["cta"], font=_fuente("Bold", 40), fill=claro, anchor="lm")
    _flecha(d, ANCHO - m - 108, by + 58, 50, acento)
    return img


DIBUJOS = {"a": dibujar_a, "b": dibujar_b}


# ---------------------------------------------------------------- estado y feeds


def cargar_estado(ruta: str) -> dict:
    if os.path.exists(ruta):
        with open(ruta, encoding="utf-8") as f:
            return json.load(f)
    return {"inicio": None, "ultimo_dia": None, "articulos": {}, "pines": []}


def guardar_json(ruta: str, datos: dict) -> None:
    with open(ruta, "w", encoding="utf-8") as f:
        json.dump(datos, f, ensure_ascii=False, indent=1, sort_keys=True)
        f.write("\n")


def elegir(arts: dict[str, dict], estado: dict, hoy: dt.date, cupo: int, dias_b: int, tableros: list[str]) -> list[tuple[str, str]]:
    reg = estado["articulos"]
    elegidos: list[tuple[str, str]] = []

    def por_fecha(urls):
        return sorted(urls, key=lambda u: (arts[u]["fecha"] or "0000", u), reverse=True)

    nuevos = por_fecha([u for u in arts if reg[u].get("nuevo") and not reg[u].get("a")])
    elegidos += [(u, "a") for u in nuevos]
    limite = (hoy - dt.timedelta(days=dias_b)).isoformat()
    vencidos = sorted([u for u in arts if reg[u].get("a") and not reg[u].get("b") and reg[u]["a"] <= limite], key=lambda u: reg[u]["a"])
    atrasados = por_fecha([u for u in arts if not reg[u].get("nuevo") and not reg[u].get("a")])
    # alternar tableros para que todos reciban pines
    colas = {t: [u for u in atrasados if arts[u]["tablero"] == t] for t in tableros}
    mezcla = []
    while any(colas.values()):
        for t in tableros:
            if colas[t]:
                mezcla.append(colas[t].pop(0))
    # un B por día como máximo, el resto para artículos sin pin
    if vencidos:
        elegidos.append((vencidos[0], "b"))
    elegidos += [(u, "a") for u in mezcla]
    elegidos += [(u, "b") for u in vencidos[1:]]
    vistos, final = set(), []
    for u, v in elegidos:
        if (u, v) not in vistos:
            vistos.add((u, v))
            final.append((u, v))
    return final[:cupo]


def con_utm(url: str, variante: str, campana: str) -> str:
    sep = "&" if "?" in url else "?"
    return url + sep + urlencode({"utm_source": "pinterest", "utm_medium": "social", "utm_campaign": campana, "utm_content": variante})


def escribir_feeds(cfg: dict, estado: dict, arts_por_url: dict, salida_pub: str, hoy: dt.date) -> dict[str, int]:
    base_url = cfg["sitio"].rstrip("/")
    ruta_web = cfg.get("ruta_web", "/pinterest")
    ventana = (hoy - dt.timedelta(days=cfg.get("dias_en_feed", 21))).isoformat()
    max_items = cfg.get("max_items_feed", 60)
    conteo = {}
    for t in cfg["tableros"]:
        pines = [p for p in estado["pines"] if p["tablero"] == t["id"] and p["fecha"] >= ventana]
        pines = sorted(pines, key=lambda p: (p["fecha"], p["id"]), reverse=True)[:max_items]
        items = []
        for p in pines:
            img_url = f"{base_url}{ruta_web}/p/{p['archivo']}"
            ruta_img = os.path.join(salida_pub, "p", p["archivo"])
            peso = os.path.getsize(ruta_img) if os.path.exists(ruta_img) else 0
            fecha = dt.datetime.fromisoformat(p["fecha"]).replace(hour=12, tzinfo=dt.timezone.utc)
            items.append(
                "<item>"
                f"<title>{escape(recortar(p['titulo'], 100))}</title>"
                f"<link>{escape(p['enlace'])}</link>"
                f"<description>{escape(recortar(p['descripcion'] or p['titulo'], 480))}</description>"
                f"<guid isPermaLink=\"false\">{escape(p['id'])}</guid>"
                f"<pubDate>{format_datetime(fecha)}</pubDate>"
                f"<enclosure url=\"{escape(img_url)}\" length=\"{peso}\" type=\"image/jpeg\"/>"
                f"<media:content url=\"{escape(img_url)}\" medium=\"image\" type=\"image/jpeg\" width=\"{ANCHO}\" height=\"{ALTO}\"/>"
                "</item>"
            )
        canal = (
            '<?xml version="1.0" encoding="UTF-8"?>\n'
            '<rss version="2.0" xmlns:media="http://search.yahoo.com/mrss/"><channel>'
            f"<title>{escape(t['nombre'])} | {escape(cfg['marca'])}</title>"
            f"<link>{escape(base_url)}/</link>"
            f"<description>{escape(t.get('descripcion') or t['nombre'])}</description>"
            f"<language>{cfg.get('idioma', 'es')}</language>"
            f"<lastBuildDate>{format_datetime(dt.datetime.combine(hoy, dt.time(12), dt.timezone.utc))}</lastBuildDate>"
            + "".join(items)
            + "</channel></rss>\n"
        )
        with open(os.path.join(salida_pub, f"{t['id']}.xml"), "w", encoding="utf-8") as f:
            f.write(canal)
        conteo[t["id"]] = len(items)
    # borrar imágenes que ya no están en ningún feed (Pinterest guarda su copia al crear el pin)
    usados = set()
    for t in cfg["tableros"]:
        pines = [p for p in estado["pines"] if p["tablero"] == t["id"] and p["fecha"] >= ventana]
        usados |= {p["archivo"] for p in sorted(pines, key=lambda p: (p["fecha"], p["id"]), reverse=True)[:max_items]}
    for ruta in glob.glob(os.path.join(salida_pub, "p", "*.jpg")):
        if os.path.basename(ruta) not in usados:
            os.remove(ruta)
    return conteo


def nombre_archivo(slug: str, variante: str) -> str:
    s = unicodedata.normalize("NFKD", slug).encode("ascii", "ignore").decode()
    s = re.sub(r"[^a-z0-9-]+", "-", s.lower()).strip("-")[:90] or "pin"
    return f"{s}-{variante}.jpg"


def correr(cfg_ruta: str, hoy: dt.date) -> int:
    with open(cfg_ruta, encoding="utf-8") as f:
        cfg = json.load(f)
    raiz = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(cfg_ruta)), cfg.get("raiz_repo", "../..")))
    salida_pub = os.path.join(raiz, cfg["salida"])
    os.makedirs(os.path.join(salida_pub, "p"), exist_ok=True)
    ruta_estado = os.path.join(os.path.dirname(os.path.abspath(cfg_ruta)), "estado.json")
    estado = cargar_estado(ruta_estado)

    arts = {a["url"]: a for a in recolectar(cfg, raiz)}
    if not arts:
        print("No encontré artículos: revisa 'fuentes' en config.json")
        return 1
    primera = estado["inicio"] is None
    if primera:
        estado["inicio"] = hoy.isoformat()
    for u in arts:
        if u not in estado["articulos"]:
            estado["articulos"][u] = {"visto": hoy.isoformat(), "nuevo": not primera}

    if estado.get("ultimo_dia") == hoy.isoformat():
        print(f"Hoy ({hoy}) ya se agregaron pines; solo regenero los feeds.")
        elegidos = []
    else:
        cupo = cfg.get("semilla", 6) if primera else cfg.get("por_dia", 2)
        tableros = [t["id"] for t in cfg["tableros"]]
        elegidos = elegir(arts, estado, hoy, cupo, cfg.get("dias_variante_b", 30), tableros)
        estado["ultimo_dia"] = hoy.isoformat()

    campana = cfg.get("campana", "pinterest-90d")
    for u, v in elegidos:
        a = arts[u]
        archivo = nombre_archivo(a["slug"], v)
        img = DIBUJOS[v](a, cfg)
        img.save(os.path.join(salida_pub, "p", archivo), "JPEG", quality=84, optimize=True, progressive=True)
        estado["articulos"][u][v] = hoy.isoformat()
        estado["pines"].append({
            "id": f"{a['slug']}-{v}",
            "url": u,
            "enlace": con_utm(u, f"{a['slug']}-{v}", campana),
            "titulo": a["titulo"],
            "descripcion": a["descripcion"],
            "tablero": a["tablero"],
            "archivo": archivo,
            "fecha": hoy.isoformat(),
        })
        print(f"+ pin {v.upper()} [{a['tablero']}] {a['titulo'][:80]}")

    conteo = escribir_feeds(cfg, estado, arts, salida_pub, hoy)
    guardar_json(ruta_estado, estado)
    sin_pin = sum(1 for u in arts if not estado["articulos"][u].get("a"))
    print(f"Artículos: {len(arts)} · pines hoy: {len(elegidos)} · aún sin pin: {sin_pin} · items por feed: {conteo}")
    return 0


def muestra(cfg_ruta: str, carpeta: str, n: int) -> int:
    with open(cfg_ruta, encoding="utf-8") as f:
        cfg = json.load(f)
    raiz = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(cfg_ruta)), cfg.get("raiz_repo", "../..")))
    arts = recolectar(cfg, raiz)
    os.makedirs(carpeta, exist_ok=True)
    arts = sorted(arts, key=lambda a: a["fecha"] or "0", reverse=True)
    elegidos = arts[:n] + sorted(arts, key=lambda a: len(a["titulo"]))[-1:]
    for a in elegidos:
        for v in ("a", "b"):
            DIBUJOS[v](a, cfg).save(os.path.join(carpeta, nombre_archivo(a["slug"], v)), "JPEG", quality=84)
    tabs = {}
    for a in arts:
        tabs[a["tablero"]] = tabs.get(a["tablero"], 0) + 1
    print(f"{len(arts)} artículos · por tablero: {tabs}")
    return 0


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("config")
    ap.add_argument("--hoy")
    ap.add_argument("--muestra")
    ap.add_argument("-n", type=int, default=2)
    args = ap.parse_args()
    if args.muestra:
        sys.exit(muestra(args.config, args.muestra, args.n))
    hoy = dt.date.fromisoformat(args.hoy) if args.hoy else dt.datetime.now(dt.timezone.utc).date()
    sys.exit(correr(args.config, hoy))
