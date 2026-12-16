# Asistente Personal IA · Etapa 1 (fundaciones)

Primera etapa del MVP descrito en el paquete de traspaso. **Nombre provisional**: no es una marca; cada usuario nombra a su asistente.

## Qué funciona de verdad en esta etapa
| Función | Estado |
|---|---|
| Registro, inicio y cierre de sesión (Supabase Auth) | Real, requiere tus credenciales de Supabase |
| Onboarding: nombre, nombre del asistente, idioma, zona horaria | Real |
| Perfil editable | Real |
| Navegación (Inicio, Hablar, Agenda, Tareas, Actividad, Perfil), móvil y escritorio | Real |
| Esfera del asistente con estados | Real (visual) |
| Esquema de base de datos completo + RLS | Real (migración SQL) |
| Pruebas: validaciones, configuración y revisión estática de la RLS | Incluidas |
| Chat con IA, tareas, agenda, recordatorios, voz, centro de actividad | **No disponible todavía** (etapas 3 a 6). Las pantallas lo dicen claramente |
| Integraciones externas (WhatsApp, reservas, pagos, calendarios) | **No conectado**, fuera del MVP |

Sin credenciales de Supabase, la portada muestra «Necesita configuración» en lugar de fallar.

## Instalación
1. Instala **Node.js 20 o superior**.
2. En esta carpeta: `npm install`
3. Crea un proyecto en [supabase.com](https://supabase.com) (plan gratuito).
4. En Supabase, abre **SQL Editor**, pega el contenido de `supabase/migrations/0001_init.sql` y ejecútalo.
5. Copia `.env.example` a `.env.local` y completa `NEXT_PUBLIC_SUPABASE_URL` (botón **Connect** del panel) y `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` (Settings → API Keys, empieza con `sb_publishable_`). Los proyectos antiguos pueden usar la clave `anon` con `NEXT_PUBLIC_SUPABASE_ANON_KEY`. Nunca uses la clave *secret* o *service_role* aquí. La clave publicable es pública por diseño: la seguridad la da la RLS.
6. Para probar rápido, en Supabase → Authentication → Providers → Email puedes desactivar «Confirm email». Para producción, déjalo activado.
7. `npm run dev` y abre http://localhost:3000

## Comandos
- `npm run dev` · desarrollo
- `npm run build` · compilación
- `npm run typecheck` · tipos
- `npm test` · pruebas

## Despliegue
Netlify o Vercel con las mismas dos variables de entorno. Nunca pongas `AI_API_KEY` con prefijo `NEXT_PUBLIC_`.

## Limitaciones conocidas
- Las pruebas de RLS son estáticas. El aislamiento real entre usuarios se probará contra una base de datos en la etapa 7.
- No hay recuperación de contraseña ni inicio con Google todavía.

## Siguientes etapas
2. Personalización avanzada · 3. Chat con IA (proveedor configurable, modo demo honesto) · 4. Tareas, recordatorios y agenda · 5. Voz · 6. Confirmaciones y actividad · 7. Pruebas, accesibilidad y despliegue.
