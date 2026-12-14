# Inmobifut · Grupo Inmobiliario — Página web demo

Demo de sitio web para **Inmobifut Grupo Inmobiliario** (Junior López, asesor inmobiliario en Cajamarca, Perú).
Colores tomados del logo: verde `#649601`, naranja `#ff7500` y marrón `#6b4426`.

Es un sitio estático (HTML + CSS + JS, sin dependencias). Para verlo, abre `index.html` en el navegador
o sírvelo con cualquier hosting estático (GitHub Pages, Netlify, Vercel…).

## Secciones
- Hero con foto real de Cajamarca y buscador (tipo, zona y presupuesto)
- Quiénes somos y cifras
- Servicios: Terrenos · Inmuebles · Inversión
- Propiedades con filtros y botón "Consultar" que abre WhatsApp con el código de la propiedad
- ¿Por qué invertir en Cajamarca?
- Cómo trabajamos (4 pasos)
- Tu asesor (Junior López)
- Testimonios (de ejemplo)
- Contacto: el formulario arma el mensaje y abre WhatsApp, y hay un mapa de Cajamarca
- Botón flotante de WhatsApp

## Qué cambiar antes de publicarla de verdad
1. **WhatsApp, teléfono y correo** → `js/main.js`, objeto `CONFIG` al inicio. Ahora tienen valores de ejemplo.
2. **Propiedades** → `js/main.js`, arreglo `PROPIEDADES`. Son referenciales, con precios en el rango de
   avisos publicados en Cajamarca (2025–2026); reemplazar por las propiedades y fotos reales.
3. **Testimonios** → `index.html`, sección "Clientes". Son de ejemplo; usar testimonios reales.
4. **Redes sociales** → enlaces de Facebook e Instagram en el footer (`href="#"`).
5. **Cifras** → sección "Quiénes somos" en `index.html`.

## Créditos de imágenes
- Fotos de Cajamarca: Wikimedia Commons, licencia CC BY-SA 4.0 / 3.0:
  *Plaza de Armas, View from Santa Apolonia* (Burkhard Mücke), *Avenida Atahualpa* (SVPG),
  *Carrers de Cajamarca13* (Pitxiquin), *Cajamarca – pequeña casa en trayecto hacia Ventanillas de Otuzco*
  (Jherson Maximiliano), *CumbemayoFrailones (1)* y *(25)* (BluesyPete).
- Otras fotos: Unsplash (licencia Unsplash).
- Foto y logo del asesor: material de Inmobifut.
