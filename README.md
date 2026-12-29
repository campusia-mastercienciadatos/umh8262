# umh8262 · Sistemas de apoyo a la decisión

Laboratorios interactivos de apoyo a **Sistemas de apoyo a la decisión** (UMH 8262, obligatoria, 3 ECTS), Máster Universitario en Estadística Computacional y Ciencia de Datos para la Toma de Decisiones, Universidad Miguel Hernández de Elche. Un solo fichero (`index.html`): funciona en el navegador, sin cuenta, sin servidor y sin clave de IA.

**Usar la app:** https://campusia-mastercienciadatos.github.io/umh8262/

**Idiomas:** español (por defecto), inglés y portugués (`?lang=en`, `?lang=pt`). Un laboratorio se abre con `?lab=<id>` (`tipos`, `matriz`, `arbol`, `modelo`, `reglas`, `motor`, `umbral`).

> *English summary.* Seven labs on decision support systems: classify cases, edit a payoff matrix, work out what information is worth, move resources in a model, build rules from data, order them in an engine and choose the cheapest threshold. First you predict, then you check, and then you practise with challenges marked by code. Works without an AI key.

## Qué hace

Cada laboratorio sigue el ciclo **predice** (pre-test; el simulador está bloqueado hasta entonces) → **experimenta** (con desafíos que comprueba el código) → **explica** → **practica** (retos generados y corregidos por código). El **simulacro** mezcla retos de todos los laboratorios.

| Laboratorio | Qué se hace | Retos de práctica | Desafíos |
|---|---|---|---|
| ¿Qué tipo de DSS es? | Clasifica casos y descubre qué deduce un motor de inferencia. | 4 tipos | 3 |
| Decidir sin probabilidades | Edita los pagos y mira cómo cambia la elección según el criterio. | 4 tipos | 3 |
| ¿Cuánto vale saber más? | Cambia la probabilidad y la calidad de un estudio y calcula si compensa pagarlo. | 4 tipos | 3 |
| ¿Y si hubiera más recursos? | Arrastra el plan de producción y mira qué recurso limita. | 4 tipos | 3 |
| Encontrar reglas en los datos | Combina condiciones y mide soporte, confianza y lift. | 4 tipos | 3 |
| El motor que dispara reglas | Ordena y activa reglas para acertar más clientes. | 4 tipos | 3 |
| El umbral más barato | Mueve el umbral de aviso y equilibra los dos tipos de error. | 4 tipos | 3 |

Además: ruta adaptativa explicada (BKT con olvido), repaso espaciado e intercalado (Leitner), progreso con ganancia de Hake, código equivalente en Python o R, panel del profesorado (`labs.json` validado y análisis de registros anónimos) y ejemplo de demostración.

## Relación con la guía docente

Los resultados de aprendizaje se copian literalmente de la guía de la UMH (validada el 18/06/2026, curso 2026-27); la traducción al portugués es del equipo. **Los temas, textos, retos, pistas y parámetros son propuestas pendientes de revisión por el profesorado**, y la app lo indica en pantalla.

- La guía distingue DSS basados en modelos y basados en datos: tres laboratorios tratan los primeros (matriz de pagos, árbol y modelo lineal) y tres los segundos (reglas, motor y umbral).
- La taxonomía del primer laboratorio es la de Power (comunicación, datos, documentos, conocimiento y modelos); la guía no dice cuál se usa en clase.
- La guía no indica software; el código en Python es una propuesta.
- El examen vale un 60 % y el portafolio de dos prácticas un 40 %. La app no prepara las memorias de prácticas.
- Los resultados «diseñar la implementación e implantación» y «analizar casos reales» se trabajan solo en parte, con casos simulados.

## Límites

- Datos y casos simulados; el modelo lineal tiene dos variables y el motor, cuatro reglas.
- No se tratan AHP ni otros métodos multicriterio, ni herramientas informáticas concretas.
- La detección de conceptos busca palabras; no evalúa si el razonamiento es correcto. El filtro del tutor reduce, no elimina, el riesgo de que revele la respuesta.
- No se ha probado con una clave de IA real ni con estudiantes: no hay datos sobre su efecto en el aprendizaje.

## IA y privacidad

La IA es opcional. Con la clave propia del estudiante (OpenAI, Google Gemini o Anthropic Claude) se activa un tutor socrático inspirado en Kestin et al. (2025, doi:10.1038/s41598-025-97652-6): recibe la solución para orientar y el código quita las frases que la revelen. No pone notas. Todo lo demás se queda en el navegador; antes del primer envío se muestra lo que sale, con correos, teléfonos e identificadores enmascarados (no los nombres propios). El registro para investigación es voluntario y anónimo; publicar resultados exige la aprobación del órgano de ética, consentimiento informado y RGPD.

## Desarrollo

`python3 build.py` monta `index.html`; `node tests/retos_test.cjs` y `node tests/dominio_test.cjs` prueban la lógica. Para adaptarla: `app.json`, `src/curriculum.js` y `src/labs.js`.

## Autoría, licencia y cita

- Fernando Borrás Rocher ([0000-0002-5519-4573](https://orcid.org/0000-0002-5519-4573)), Universidad Miguel Hernández de Elche
- Joaquín Sánchez Soriano ([0000-0002-0458-2971](https://orcid.org/0000-0002-0458-2971)), Universidad Miguel Hernández de Elche
- Kristina Polotskaya ([0000-0002-6116-6368](https://orcid.org/0000-0002-6116-6368)), Universidad Miguel Hernández de Elche
- Alejandro Rabasa Dolado ([0000-0002-6243-9831](https://orcid.org/0000-0002-6243-9831)), Universidad Miguel Hernández de Elche

Licencia MIT (`LICENSE`). Cita: Borrás Rocher, F., Sánchez Soriano, J., Polotskaya, K., Rabasa Dolado, A. (2026). *umh8262: interactive labs for Decision support systems (UMH Master's Degree in Computational Statistics and Data Science for Decision Making)* (versión 1.0.0) [Software]. https://doi.org/10.5281/zenodo.25769739 Metadatos en `CITATION.cff`.
