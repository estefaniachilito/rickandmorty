# Rick and Morty (Angular) — HU-01

Aplicación Angular que consume la API pública de Rick and Morty y muestra personajes en **tarjetas (cards)** con **imagen, nombre, estado y especie**, incluyendo **estado de carga** (“Cargando…”) y mejoras extra (**búsqueda por nombre** y **filtro por estado**).

## Endpoint

- `https://rickandmortyapi.com/api/character`
- Búsqueda por nombre: `https://rickandmortyapi.com/api/character/?name=rick`
- Filtro por estado: `https://rickandmortyapi.com/api/character/?status=alive`

## Cómo ejecutar

```bash
npm install
npm start
```

Luego abre `http://localhost:4200/`.

## Estructura relevante (buenas prácticas)

- **Servicio HTTP (obligatorio)**: `src/app/services/character.service.ts`
- **Modelos/Interfaces**: `src/app/models/character.model.ts`
- **Componente de visualización**: `src/app/character-page/character-page.component.*`
- **Configuración HttpClient**: `src/app/app.config.ts` (usa `provideHttpClient()`)

## Funcionalidades implementadas

- **Consumo de API** con `HttpClient`.
- **Render dinámico** con `*ngFor` e interpolación `{{ }}`.
- **Cards** por personaje con **imagen, nombre, estado, especie**.
- **Estado de carga**: se muestra “Cargando…” al consultar.
- **Extra**: búsqueda por nombre (parámetro `name`) y filtro por estado (`status`).

## Evidencia (captura de pantalla)

1. Ejecuta el proyecto (`npm start`).
2. Abre `http://localhost:4200/`.
3. Toma una captura y guárdala, por ejemplo, como `docs/screenshot.png`.

## Publicación en GitHub (pasos)

Desde la carpeta del proyecto (`rick-morty`):

```bash
git status
git add .
git commit -m "HU-01: listar personajes de Rick and Morty"
```

En GitHub, crea un repositorio nuevo y luego:

```bash
git remote add origin <URL-del-repo>
git branch -M main
git push -u origin main
```

