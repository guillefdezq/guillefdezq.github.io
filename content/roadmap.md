---
title: Hoja de ruta de LucidOS
description: Visión, líneas futuras y experimentos previstos para el portfolio y jardín digital.
tags:
  - lucidos
  - roadmap
  - proyectos
---

# LucidOS — Next steps

> [!note] Proyecto vivo
> Esta hoja de ruta recoge ideas y líneas de exploración, no funcionalidades ya terminadas ni compromisos con fechas de entrega.

## Visión

Quiero que LucidOS evolucione desde un portfolio y jardín digital hacia un espacio personal interactivo inspirado en los sistemas operativos, donde convivan mis conocimientos técnicos, proyectos, experimentos, música y aficiones. La interfaz debe invitar a explorar y descubrir conexiones, sin renunciar a la velocidad, la accesibilidad ni la independencia del contenido Markdown.

## Líneas que quiero explorar

### Identidades visuales intercambiables

- **Unix / MS-DOS / VGA:** conservar la interfaz actual como tema principal, con IBM VGA 8×16, paneles negros, grises y azules.
- **Chicago / Windows 95 y 98:** ventanas biseladas, escritorio clásico, menús y barras de tareas.
- **Frutiger Aero / Windows Vista y 7:** cristal, transparencias, degradados y naturaleza vectorial.
- Selector de temas persistente, sin recargar la página y sin alterar las notas.
- Logotipos, iconos y fondos realizados mediante SVG y CSS, respetando la identidad de LucidOS.

### Música y cultura

Crear una sección dedicada a la música: descubrimientos, álbumes, géneros, artistas, listas de reproducción y notas personales, conectados mediante el grafo.

Me gustaría explorar un reproductor inspirado en Winamp o en las interfaces multimedia clásicas, con controles de reproducción y volumen, sin reproducción automática. Utilizaría audio propio o autorizado y enlaces a plataformas externas para música de terceros, evitando redistribuir contenido protegido sin permiso.

### Terminal y herramientas Linux

Quiero ampliar la terminal de LucidOS para que permita explorar el sitio, ejecutar scripts de Bash o herramientas de Linux en un entorno adecuado y consultar información actualizada.

Comandos propuestos:

| Comando | Función prevista |
| --- | --- |
| `help`, `ls`, `cd`, `pwd`, `cat` | Navegar y consultar notas |
| `grep docker`, `find linux` | Buscar contenido dentro del jardín digital |
| `search <consulta>` | Buscar información en fuentes externas compatibles |
| `github <repositorio>` | Consultar datos públicos de repositorios |
| `man <comando>` | Consultar referencias y ejemplos de Linux |
| `run <script>` | Ejecutar ejemplos autorizados en un entorno aislado, si es viable |

#### Arquitectura y límites

GitHub Pages sirve archivos estáticos: no puede ejecutar Bash en el servidor al recibir una petición. La primera vía será JavaScript en el navegador, con comandos de navegación, búsqueda local y consultas a APIs públicas que admitan CORS. Las respuestas externas dependerán de disponibilidad, límites de uso y actualización de las fuentes.

Como línea experimental, me gustaría investigar la ejecución de herramientas compiladas a WebAssembly o de un sistema Linux emulado en el navegador, cargado únicamente bajo demanda y aislado del sitio. No equivale a disponer de una shell del servidor y puede resultar demasiado pesado en móviles modestos.

GitHub Actions podrá ejecutar scripts reales de Bash en tareas programadas o al publicar cambios, generando archivos JSON y otros datos que la web pueda leer. Estas tareas no constituyen una API interactiva en tiempo real.

Si algún experimento necesita un backend, se evaluará aparte; no quiero que el funcionamiento básico dependa de un servidor propio. No se expondrán secretos, tokens de escritura, ni ejecución arbitraria de comandos en infraestructura compartida.

## Otras ideas para explorar

Las siguientes son propuestas abiertas, no decisiones definitivas.

- **Escritorio interactivo:** lanzador de aplicaciones, ventanas opcionales, navegación por teclado y paneles adaptables a móvil.
- **Laboratorio de ingeniería:** demostraciones interactivas de algoritmos, redes, estructuras de datos, compiladores y sistemas de recomendación.
- **Biblioteca técnica:** fichas de comandos, fragmentos de código, apuntes, tutoriales y documentación enlazada.
- **Panel de proyectos:** repositorios, lenguajes y actividad pública mediante datos de GitHub, con caché y actualización controlada.
- **Museo de interfaces:** evolución de sistemas operativos, diseño gráfico y tecnología, con recreaciones originales.
- **Registro de actividad:** diario de aprendizaje, changelog, notas recientes y RSS.
- **Grafo avanzado:** filtros por etiquetas, agrupaciones temáticas y recorridos de aprendizaje.
- **Modo ligero y offline:** evaluar caché local y PWA, manteniendo una experiencia usable sin cargar experimentos pesados.
- **Herramientas de consulta:** calculadoras de redes, conversores, codificación de texto y utilidades de desarrollo locales.

## Orden orientativo de desarrollo

| Fase | Objetivo |
| --- | --- |
| 1 | Estabilizar la interfaz VGA, accesibilidad y rendimiento |
| 2 | Ampliar el contenido técnico, portfolio y música |
| 3 | Crear un sistema de temas y preferencias persistentes |
| 4 | Ampliar la terminal y la búsqueda local |
| 5 | Integrar fuentes públicas de información y datos actualizados mediante APIs o Actions |
| 6 | Experimentar con herramientas Linux aisladas, WebAssembly y escritorio interactivo |

## Principios

- GitHub Pages y Quartz como base estática.
- Markdown y wikilinks como fuente principal del conocimiento.
- Recursos gráficos vectoriales y tipografías servidas localmente.
- Carga progresiva: música, emulación y herramientas avanzadas solo cuando se soliciten.
- Seguridad, privacidad, licencias, accesibilidad y navegación por teclado.
- Mantener la web ligera, especialmente para dispositivos de bajo rendimiento.

## Referencias técnicas

- [GitHub Pages: creación de un sitio estático](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site)
- [Frutiger Aero — CARI](https://cari.institute/aesthetics/frutiger-aero)

## Nodos relacionados

- [[index|Inicio]]
- [[proyectos|Proyectos]]
- [[laboratorio|Laboratorio]]
- [[tecnologia|Tecnología]]
- [[hobbies|Aficiones]]
