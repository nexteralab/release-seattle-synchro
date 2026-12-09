# Mapeo de contenido editable — Seattle Synchro

Estado al 8 de diciembre de 2026. Qué se puede editar hoy desde el admin, qué sigue fijo en el código y en qué orden pasarlo al constructor de páginas.

## Cómo se edita

| Forma | Dónde | Qué guarda |
|---|---|---|
| **Constructor de páginas** (como bison / Cleaning Paradise) | Admin › Pages › Edit page | `config['page:<ruta>'] = { blocks }`. Cada sección es un bloque: editar, ocultar, reordenar, duplicar, agregar componentes; vista previa en vivo; "Reset to design". |
| Editor propio de la página | Admin › Booster | `config['booster']` |
| Tablas | Admin › Blogs / News / Coaches / Subscriptions | `posts`, `news`, `coaches`, `subscriptions` |

**SEO de cada página** (Admin › Pages › botón *SEO* en la lista, o *Edit SEO* dentro del editor): meta title, meta description e imagen para compartir, con vista previa de Google; *noindex* solo para admins. Arranca con lo que tenía cada ruta (`SEO_SEED` en `src/lib/page-seo.ts`, sacado de los `head()` de las 29 páginas); lo guardado va en `config['seo:<ruta>']` y `withSeo()` lo aplica en el head (canonical, keywords y JSON-LD siguen en la ruta). *Reset to original* borra la fila.

Componentes que se pueden agregar a cualquier página del constructor: Image + text, Cards, Call to action banner, Text, Checklist, Steps, Numbers, Questions (FAQ), Photo gallery, Video, Quote, Reviews, Logos (sponsors).

## Página por página

Leyenda: ✅ editable · 🟡 parcial · ❌ fijo en el código

### Home — `/` ✅ constructor de páginas
Hero, Summer Camp (Image + text), Our Programs (Cards), Latest News, Meet Our Coaches, Our Sponsors (Logos), Latest from Our Blog, Reviews. Todo editable, más componentes nuevos.
- Las noticias, posts y coaches siguen viniendo de sus secciones del admin; en el constructor se editan los títulos y los links.
- SEO (title, description, JSON-LD): fijo.

### Programs — ✅ todo en el constructor de páginas
Las 10 páginas de programas y las 6 de Summer Camp por ciudad se editan en **Admin › Pages** (se quitó "Programs" del menú; los enlaces viejos `/app/programs/*` redirigen ahí). Cada sección es un bloque con todo su texto, fotos, links, listas, FAQ y precios; se pueden ocultar, reordenar, duplicar y agregar componentes.

| Página | Secciones |
|---|---|
| `/programs` | Hero, 3 filas Recreational / Beginner / Competitive (mismo bloque, con chips), grilla de programas de temporada, banner |
| `/programs/recreational` | Hero, overview, Sharks & Mermaids, class look, who for, gymnastics fit, tabla comparativa, Summer Camp fit, FAQ, Reviews, banner |
| `/programs/beginner` | Foto, título, Novice (+ tryouts, first practice, nota), Intermediate, banner |
| `/programs/competitive` | Hero, overview, 12 & Under, 13–15, Junior, Senior, banner |
| `/programs/elite-clinic` | Hero, overview, detalles + precios, coaches, banner |
| `/programs/summer-camp` | Hero, overview, sesiones, requisitos, Reviews, banner |
| `/programs/summer-camp/<ciudad>` ×6 | Hero, why kids love it, about, what to bring, pick your week, pools + mapa, FAQ, banner (cada ciudad por separado) |
| `/programs/free-try` | Hero, overview, comparación Free Try vs Try Out, seguridad, requisitos, FAQ, banner |
| `/programs/try-out` | Hero, comparación, requisitos, equipo, alternativas, Reviews, FAQ, banner |
| `/programs/private-lessons` | Hero, overview, pasos, beneficios, banner |
| `/programs/shows` | Hero, overview, "What we offer" |

- **Sin editar en el constructor**, cada página muestra lo que ya estaba publicado (`config['<programa>']` de los editores viejos). Al guardar en Pages, manda `config['page:<ruta>']`.
- El FAQ de las páginas sale en el JSON-LD desde el bloque de FAQ. El resto del SEO sigue fijo.
- Fijo a propósito: íconos decorativos, anclas (`#novice`, `#junior`…), pines del mapa de Summer Camp.
- Datos repetidos: en Summer Camp las fechas aparecen en varias secciones (overview + sesiones; en cada ciudad: about, pick your week, mapa). Al cambiar fechas hay que tocar cada una.
- Pendiente de contenido (no se tocó): bullets de Shows copiados de Competitive; meta/JSON-LD de Free Try dice 7–11 años y la página 6–12; FAQ de Try Out dice "check the dates above" sin fechas; el JSON-LD de Summer Camp tiene fechas 2026 fijas; el campo `schedule` de Elite Clinic nunca se mostró.

### Team — ✅ en el constructor
| Página | Secciones (Admin › Pages) | Datos de otra sección del admin |
|---|---|---|
| `/team/about-us` | Hero, intro, misión, visión (íconos a elegir), valores (íconos a elegir), What We Do, banner | — |
| `/team/coaches` | Foto, título, lista de coaches, banner | Los coaches (Admin › Coaches) |
| `/team/blog` | Banner de título, lista (textos de destacado, "Recent", vacío), newsletter | Los posts (Admin › Blogs) |
| `/team/news` | Igual que el blog | Las noticias (Admin › News) |

El detalle de cada post/noticia sigue con su editor (Admin › Blogs / News).

### Athletes — ✅ en el constructor
| Página | Secciones (Admin › Pages) |
|---|---|
| `/athletes/hall-of-fame` | Foto, intro, 4 perfiles (foto, medallas, carrera), equipos nacionales USA y Brasil, números, oro olímpico 1984, banner |
| `/athletes/safety` | Hero con cita, temas (SafeSport, conmociones, paro cardíaco) con links, banner |
| `/athletes/health` | Hero, temas (nutrición, sueño, hidratación) con links, banner |
| `/athletes/knoxing` | Hero, intro, materiales, pasos, recursos (videos) |
| `/athletes/sport-psychology` | Hero con cita, intro, habilidades (ícono a elegir, viñetas) |

### Boosters — ✅ en el constructor
| Página | Secciones (Admin › Pages) | Datos de otra sección del admin |
|---|---|---|
| `/booster/donate` | Foto, about (EIN/UBI), ways to give (dirección, PayPal: cuenta y montos), documentos (textos), banner | Los documentos (Admin › Booster) |
| `/booster/fundraising` | Hero, socios (lista editable; **AmazonSmile ya no existe**, el cliente decide), banner | — |

Fijo en el código: los JSON-LD de estas rutas (taxID de Donate, socios de Fundraising, pasos HowTo de Knoxing) y los nombres de las categorías de documentos.

### Contact — `/contact-us` ✅ en el constructor
Hero, email, teléfono, horario y título del formulario. Fijo: los asuntos del formulario y el destinatario del correo. El horario **no coincide con el del footer** (el footer sigue fijo).

### Piezas globales — todo ❌
- **Menú:** 4 menús desplegables con textos e imágenes.
- **Footer:** frase, redes sociales, links, teléfono, horario, copyright.
- **Aviso emergente:** ✅ Admin › Pop-up (contenido, imagen, botón, páginas, fechas, retraso, frecuencia, "mostrar de nuevo").
- **Banner de cookies.**
- **SEO de cada página:** title, description, OG y JSON-LD. Solo es editable en blog y news.

## Plan para pasar todo al constructor

Cada página se convierte igual que el home: sus secciones pasan a ser bloques con el texto de hoy como valor por defecto, así que la página se ve idéntica hasta que alguien la edite.

1. ~~Programas~~ ✅ hecho.
2. ~~Team, Contact, Athletes y Boosters~~ ✅ hecho: todas las páginas públicas están en el constructor.
3. **Globales:** menú, footer, modal de anuncio.
4. ~~SEO por página~~ ✅ hecho.
5. **Corregir de paso:** los bullets de Shows, AmazonSmile y los horarios de Contact y Footer.
