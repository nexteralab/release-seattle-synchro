# Mapeo de contenido editable — Seattle Synchro

Estado al 8 de diciembre de 2026. Qué se puede editar hoy desde el admin, qué sigue fijo en el código y en qué orden pasarlo al constructor de páginas.

## Cómo se edita

| Forma | Dónde | Qué guarda |
|---|---|---|
| **Constructor de páginas** (como bison / Cleaning Paradise) | Admin › Pages › Edit page | `config['page:<ruta>'] = { blocks }`. Cada sección es un bloque: editar, ocultar, reordenar, duplicar, agregar componentes; vista previa en vivo; "Reset to design". |
| Editor propio de la página | Admin › Programs › …, Booster | `config['<programa>']`, `config['booster']` |
| Tablas | Admin › Blogs / News / Coaches / Subscriptions | `posts`, `news`, `coaches`, `subscriptions` |

Componentes que se pueden agregar a cualquier página del constructor: Image + text, Cards, Call to action banner, Text, Checklist, Steps, Numbers, Questions (FAQ), Photo gallery, Video, Quote, Reviews, Logos (sponsors).

## Página por página

Leyenda: ✅ editable · 🟡 parcial · ❌ fijo en el código

### Home — `/` ✅ constructor de páginas
Hero, Summer Camp (Image + text), Our Programs (Cards), Latest News, Meet Our Coaches, Our Sponsors (Logos), Latest from Our Blog, Reviews. Todo editable, más componentes nuevos.
- Las noticias, posts y coaches siguen viniendo de sus secciones del admin; en el constructor se editan los títulos y los links.
- SEO (title, description, JSON-LD): fijo.

### Programs
| Página | Estado | Editable | Fijo |
|---|---|---|---|
| `/programs` | ❌ | — | Hero, 3 filas Recreational/Beginner/Competitive con chips, grilla de 5 programas de temporada, banner |
| `/programs/recreational` | 🟡 editor propio | Hero, overview, detalles del programa, "class look", "who for", gymnastics fit, tabla comparativa, Summer Camp fit, FAQ, banner | Imágenes de 3 secciones, etiquetas, Reviews |
| `/programs/beginner` | 🟡 editor propio | Hero, overview, Novice e Intermediate (edades, coaches, horarios, costos, registro), tryouts, first practice, nota, banner | Etiquetas de sección, alt del hero, botones a Contact / Tryouts |
| `/programs/competitive` | 🟡 editor propio | Hero, overview, 12 & Under, Youth, Junior (con highlights), Senior, banner | Etiquetas, imagen de Junior |
| `/programs/elite-clinic` | 🟡 editor propio | Título, fechas, hora, nivel, ubicación, manager, precios, coaches, objetivos, packing list, link de registro | Textos de las secciones, banner. **El botón "Register Now" del hero ignora el link editable.** El campo `schedule` no se muestra ni se edita. |
| `/programs/summer-camp` | 🟡 editor propio | Hero, overview, detalles, sesiones, fechas, precio, requisitos, reviews, banner | Etiquetas, SEO |
| `/programs/summer-camp/<ciudad>` (6) | ❌ | — | Todo: textos por ciudad, FAQ, semanas, precios, mapa |
| `/programs/free-try` | 🟡 editor propio | Fecha, hora, edades, ubicación, hero, seguridad, FAQ, banner | Texto del overview, "Free, no card required", lista de requisitos, imagen de la piscina, comparación Free Try vs Try Out |
| `/programs/try-out` | ❌ | Lee `config['try-out']` pero **no hay editor** | Hero, requisitos, equipo, alternativas, Reviews, FAQ (7), banner |
| `/programs/private-lessons` | ❌ | — | Hero, overview, 3 pasos, 5 beneficios, banner |
| `/programs/shows` | ❌ | — | Hero, overview, 5 bullets (**parecen copiados de Competitive**) |

### Team
| Página | Estado | Editable | Fijo |
|---|---|---|---|
| `/team/about-us` | ❌ | — | Hero, intro, misión, visión (4), valores (11), What We Do, banner |
| `/team/coaches` | 🟡 | Los coaches (Admin › Coaches) | Hero, etiquetas, banner |
| `/team/blog` y posts | 🟡 | Los posts, con SEO por post (Admin › Blogs) | Títulos de la lista, bloque "Stay Updated", banner del post |
| `/team/news` y noticias | 🟡 | Las noticias, con SEO (Admin › News) | Igual que el blog |

### Athletes — todo ❌
| Página | Contenido fijo |
|---|---|
| `/athletes/hall-of-fame` | Perfiles (Coach Yuki, Keana Hunter, Audrey Kwon, Jillian Penner), equipos nacionales USA y Brasil, números del equipo, oro olímpico 1984, banner |
| `/athletes/safety` | SafeSport, conmociones, paro cardíaco (con links), banner |
| `/athletes/health` | Nutrición, sueño, hidratación (con links), banner |
| `/athletes/knoxing` | Materiales (8), 3 pasos, 5 videos |
| `/athletes/sport-psychology` | Intro y 7 habilidades mentales con 4 puntos cada una |

### Boosters
| Página | Estado | Editable | Fijo |
|---|---|---|---|
| `/booster/donate` | 🟡 | Documentos por categoría (Admin › Booster) | Descripción del club, EIN/UBI, dirección postal, montos de PayPal, banner |
| `/booster/fundraising` | ❌ | — | 3 socios (**AmazonSmile ya no existe**), banner |

### Contact — `/contact-us` ❌
Hero, email, teléfono, horario (**no coincide con el del footer**), asuntos del formulario, destinatario del correo.

### Piezas globales — todo ❌
- **Menú:** 4 menús desplegables con textos e imágenes.
- **Footer:** frase, redes sociales, links, teléfono, horario, copyright.
- **Modal de anuncio:** "Recreational Programs". Aparece en todas las rutas, incluido `/app`.
- **Banner de cookies.**
- **SEO de cada página:** title, description, OG y JSON-LD. Solo es editable en blog y news.

## Plan para pasar todo al constructor

Cada página se convierte igual que el home: sus secciones pasan a ser bloques con el texto de hoy como valor por defecto, así que la página se ve idéntica hasta que alguien la edite.

1. **Páginas 100% fijas, de mayor a menor uso:** About Us, Programs, Try Out, Private Lessons, Shows, Contact, Fundraising y las 5 de Athletes.
2. **Páginas de programas con editor propio:** migrar sus campos a bloques para tener un solo editor por página. Hay que decidir si se mantienen los editores actuales.
3. **Globales:** menú, footer, modal de anuncio.
4. **SEO por página:** título, descripción e imagen, con vista previa de Google, como el "Edit SEO" de Cleaning Paradise.
5. **Corregir de paso:** el link de registro del hero de Elite Clinic, los bullets de Shows, AmazonSmile y los horarios de Contact y Footer.
