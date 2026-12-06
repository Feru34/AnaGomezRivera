# Ana María Gómez Rivera — sitio personal

Sitio personal de **Ana María Gómez Rivera**, estudiante de último semestre de Derecho en la Universidad de los Andes.

Next.js 16 + TypeScript + Tailwind CSS v4. Sitio estático, responsive, modo claro/oscuro y 3 idiomas (`es` · `en` · `fr`).

## Desarrollo

```bash
npm install
npm run dev -- -p 3211   # http://localhost:3211
```

## Cómo actualizar contenido

- **Textos:** `src/i18n/dictionaries/{es,en,fr}.json`. Mantén la misma estructura en los tres.
- **Correo, LinkedIn, rutas de archivos:** `src/content/profile.ts`.
- **CV descargable:** reemplaza `public/assets/docs/cv-ana-maria-gomez-rivera.pdf`.
- **Foto:** `public/assets/images/ana-maria-gomez-rivera.jpg` (actualiza el tamaño en `profile.ts`).
- **Dominio:** `src/lib/site.ts`.

## Despliegue

Vercel, sin configuración extra. `NEXT_PUBLIC_SITE_URL` sobreescribe el dominio en previews.
