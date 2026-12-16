# Astro Starter Kit: Basics

```sh
npm create astro@latest -- --template basics
```

> 🧑‍🚀 **Seasoned astronaut?** Delete this file. Have fun!

## 🚀 Project Structure

Inside of your Astro project, you'll see the following folders and files:

```text
/
├── public/
│   └── favicon.svg
├── src
│   ├── assets
│   │   └── astro.svg
│   ├── components
│   │   └── Welcome.astro
│   ├── layouts
│   │   └── Layout.astro
│   └── pages
│       └── index.astro
└── package.json
```

To learn more about the folder structure of an Astro project, refer to [our guide on project structure](https://docs.astro.build/en/basics/project-structure/).

## 🧞 Commands

All commands are run from the root of the project, from a terminal:

| Command                   | Action                                           |
| :------------------------ | :----------------------------------------------- |
| `npm install`             | Installs dependencies                            |
| `npm run dev`             | Starts local dev server at `localhost:4321`      |
| `npm run build`           | Build your production site to `./dist/`          |
| `npm run preview`         | Preview your build locally, before deploying     |
| `npm run astro ...`       | Run CLI commands like `astro add`, `astro check` |
| `npm run astro -- --help` | Get help using the Astro CLI                     |

## 👀 Want to learn more?

Feel free to check [our documentation](https://docs.astro.build) or jump into our [Discord server](https://astro.build/chat).
"# tienda-astro" 

# Tienda Austro

Tienda en línea de artesanías y productos elaborados por comunidades del Austro ecuatoriano. Proyecto académico desarrollado con Astro.

## Estudiante

- Andrés Cedillo Martínez

## Catálogo

![Captura del catálogo de Tienda Austro](./docs/screencapture-localhost-4321-productos-2026-12-06-21_55_52.png)

## Enlaces

- [Repositorio en GitHub](https://github.com/sacedillo005-dotcom/tienda-astro)
- [Tienda publicada en Vercel](https://tienda-astro-zeta.vercel.app/)

## Uso de IA

### Informe 1 — Semana 8: "Framework web: Construimos con Astro"

Registro resumido de las consultas y resultados de la conversación:

1. **Ampliar la tienda (Parte B).** Se pidió agregar tres productos, crear la página Nosotros con el Layout, enlazarla desde el Header, crear un componente con props y comprobar el build y el preview. Se revisó la estructura del proyecto y la documentación de Astro sobre rutas y componentes. Se implementaron la página `/nosotros`, el enlace de navegación y el componente `Beneficio.astro`, utilizado tres veces. `npm run build` terminó correctamente.
2. **Aclarar los productos existentes.** La primera lectura interpretó que faltaban otros tres productos y se añadieron temporalmente los IDs 10–12. Luego se aclaró que el paso de productos ya estaba hecho: las Havaianas de mujer, la estatua y el juguete de esferas. Al revisar de nuevo `productos.js`, figuraban como los productos 7, 8 y 9; por tanto, el paso 1 ya estaba completo y el foco quedó en los pasos 2 y 3.
3. **Publicar y documentar (Parte C).** Se compartieron los requisitos de GitHub, Vercel y README. La revisión encontró el remoto `origin` configurado para `sacedillo005-dotcom/tienda-astro`, la rama `main`, las exclusiones de `node_modules/` y `dist/` en `.gitignore`, y los enlaces de GitHub y Vercel. También se localizó la captura del catálogo en la raíz y se enlazó desde el README.
4. **Registrar el uso de IA.** Se pidió resumir las consultas, objetivos, palabras clave y cómo cada paso llevó al siguiente, sin inventar interacciones. Este apartado responde a esa solicitud usando el historial de la conversación.

**Pendientes y límites:** la compilación pasó, pero no se completó `npm run preview` porque se denegó el permiso para iniciar el servidor. Tampoco se hizo `git push` ni se ejecutó un despliegue; esos pasos quedan por realizar en las cuentas correspondientes.

### Informe 2 — Semana 9: "Estructura por secciones"

Registro de las consultas y resultados de las conversaciones de trabajo de Semana 9, en el orden en que se realizaron:

| Consulta o prompt | Objetivo | Información y palabras clave obtenidas | Cómo llevó a la siguiente consulta |
| --- | --- | --- | --- |
| Se solicitaron cuatro retos para el catálogo y el inicio: mover la barra lateral, mostrar precios extremos, agregar enlaces «Volver arriba» y mostrar los tres productos más económicos. | Aplicar cambios de diseño y cálculos al catálogo. | Se trabajó con `grid-template-columns`, `grid-template-areas`, `Math.min`, `Math.max`, `href="#"` y `sort()`. La compilación pasó; `npm ci` informó cuatro vulnerabilidades moderadas en dependencias. | Después de los cambios se consultó por un indicador de error en `tsconfig.json`. |
| Se preguntó por qué `tsconfig.json` mostraba un error. | Comprobar si la configuración o los cambios recientes estaban causando un problema. | La revisión indicó que la configuración era válida y que `npm run build` pasaba; el cambio observado era la falta de un salto de línea final, no un error de TypeScript. | Se pasó de revisar el archivo a comprobar los resultados funcionales esperados del sitio. |
| Se compartieron criterios de aceptación para inicio, catálogo y móvil. | Verificar y completar la estructura y navegación: cinco secciones en inicio; enlace a `/productos#ceramica`; barra lateral de 240 px a la izquierda; cinco categorías con conteos; barra fija, desplazamiento suave y diseño móvil a 375 px sin scroll horizontal. | La revisión agrupó Calzado, Figura y Juguetes dentro de Accesorios para mantener los nueve productos y cinco categorías. Se retiró «Lo más económico» del inicio para respetar las cinco secciones indicadas. Esto actualizó el requisito inicial de poner la barra a la derecha y mostrar los tres productos más baratos. Se informó que la compilación y las comprobaciones en navegador pasaron. | Con las secciones y sus destinos definidos, se pidió añadir una navegación que permitiera llegar a ellas desde el encabezado. |
| Se pidió agregar al `<header>` una barra `<nav>` con Bienvenida, Destacados, Categorías, Beneficios y Llamado, en ese orden. | Facilitar la navegación entre las secciones del inicio. | Se informó que los enlaces se añadieron en ese orden y que se conservaron Productos y Nosotros al final; el menú se adaptó a pantallas pequeñas. No se pudo ejecutar el build de este último cambio porque se denegó el permiso. | Luego se inició la tarea identificada explícitamente como Semana 9 y se precisaron sus entregables. |
| Se presentó el objetivo general de Semana 9 y después se aclaró la Parte A: los wireframes de inicio y catálogo ya estaban hechos; faltaba diseñar Contacto y explicar la organización de cada wireframe. | Alinear el trabajo con los entregables reales antes de continuar con la implementación. | La aclaración especificó las zonas de Contacto (encabezado, contenido con al menos dos secciones, barra lateral y pie) y pidió ideas iniciales de 2 o 3 líneas para las explicaciones. Se propusieron textos de partida para Inicio, Catálogo y Contacto. La primera implementación de Contacto se había iniciado antes de recibir estos requisitos detallados. | Con la estructura aclarada, se solicitó la Parte B para convertir el diseño en componentes y página funcional. |
| Para la Parte B se pidió crear «Nuestros artesanos» como componente con tres talleres en un arreglo, agregarlo al inicio y completar Contacto con Layout, `grid-template-areas`, `<aside>`, dos `<section>` con `<h2>` y diseño móvil de una columna. | Implementar los elementos definidos para la tarea y su adaptación móvil. | Se informó que `Artesanos.astro` muestra tres talleres y se agregó al inicio; Contacto incluye las dos secciones y la barra lateral, y se agregó el enlace al Header. La compilación no se ejecutó porque se denegó el permiso para usar la terminal. | La conversación terminó tras confirmar la implementación y dejar registrada la limitación de validación. |