# API Encomiendas — Prueba Práctica EMP-2026

API REST de una **agencia de encomiendas** construida con **NestJS**, **Drizzle ORM** y **PostgreSQL**.

- **Control interno:** EMP-2026 · ref **ENC-J2**
- **Base de datos:** `prueba_encomiendas`
- **Puerto:** `3151`
- **Swagger:** http://localhost:3151/docs

---

## 📦 Stack

| Capa        | Tecnología                       |
|-------------|----------------------------------|
| Framework   | NestJS 11                        |
| ORM         | Drizzle ORM + drizzle-kit        |
| Base de datos | PostgreSQL 16                  |
| Validación  | class-validator + class-transformer |
| Documentación | @nestjs/swagger (`/docs`)      |
| Gestor de paquetes | pnpm                      |

---

## 🗄️ Modelo de datos (6 tablas, todas relacionadas con llaves foráneas)

```
agencias ──< repartidores   (cada repartidor pertenece a una agencia)
agencias ──< paquetes       (agencia de origen y agencia de destino)
clientes ──< paquetes       (quién lo envía / remitente)
tarifas  ──< paquetes       (costo según el tamaño: tarifa × peso)
paquetes ──< seguimientos   (cada cambio de manos se anota)
agencias ──< seguimientos   (dónde está ahora el paquete)
repartidores ──< seguimientos (quién lo lleva ahora)
```

- **CRUD completo** (crear, listar, ver uno, actualizar, eliminar): `agencias`, `clientes`, `paquetes`
- **Solo crear y listar**: `tarifas`, `repartidores`, `seguimientos`
- **Borrado lógico** en las tres tablas con CRUD (`deletedAt`): el registro deja de devolverse pero sigue en la base.
- Cada tabla vive en `src/drizzle/Schema/` (una por archivo) y tiene su módulo (`controller`, `service`, `module`, `dto`).

---

## 🚀 Puesta en marcha

### 1. Requisitos

- Node.js 18+ y pnpm
- PostgreSQL corriendo en `localhost:5432`

### 2. Crear la base de datos

```sql
CREATE DATABASE prueba_encomiendas;
```

### 3. Variables de entorno

```bash
cp .env.example .env
```

Edita `DATABASE_URL` con tu usuario y contraseña:

```
PORT=3151
APP_BUILD=ENC-J2
DATABASE_URL=postgres://usuario:password@localhost:5432/prueba_encomiendas
```

> ⚠️ `.env` **no se sube a GitHub** (está en `.gitignore`). Se sube solo el `.env.example`.

### 4. Instalar dependencias

```bash
pnpm install
```

### 5. Generar y aplicar las migraciones

```bash
pnpm db:generate   # genera el SQL en src/drizzle/migrations
pnpm db:migrate    # aplica las migraciones a la base
```

> Las 6 tablas deben verse en pgAdmin. La API además aplica las migraciones pendientes automáticamente al arrancar.

### 6. Levantar la API

```bash
pnpm start:dev     # desarrollo (watch)
# o
pnpm build && pnpm start:prod
```

- API: http://localhost:3151
- Swagger: http://localhost:3151/docs

---

## 🔌 Endpoints

| Método | Ruta | Descripción | Códigos |
|--------|------|-------------|---------|
| POST | `/agencias` | Crear agencia | 201, 400, 409 |
| GET | `/agencias` | Listar agencias | 200 |
| GET | `/agencias/:id` | Ver una agencia | 200, 404 |
| PATCH | `/agencias/:id` | Actualizar agencia | 200, 404, 409 |
| DELETE | `/agencias/:id` | Eliminar (borrado lógico) | 200, 404 |
| POST | `/clientes` | Crear cliente | 201, 400, 409 |
| GET | `/clientes` | Listar clientes | 200 |
| GET | `/clientes/:id` | Ver un cliente | 200, 404 |
| PATCH | `/clientes/:id` | Actualizar cliente | 200, 404, 409 |
| DELETE | `/clientes/:id` | Eliminar (borrado lógico) | 200, 404 |
| POST | `/tarifas` | Crear tarifa (tamaño) | 201, 400, 409 |
| GET | `/tarifas` | Listar tarifas | 200 |
| POST | `/repartidores` | Crear repartidor (envía `agenciaId`) | 201, 400, 404, 409 |
| GET | `/repartidores` | Listar repartidores (con su agencia) | 200 |
| POST | `/paquetes` | Crear paquete (envía FKs; el costo se calcula) | 201, 400, 404, 409 |
| GET | `/paquetes` | **Listar con filtros y paginación** | 200, 400 |
| GET | `/paquetes/:id` | Ver un paquete con sus relaciones | 200, 404 |
| PATCH | `/paquetes/:id` | Actualizar paquete | 200, 404, 409 |
| DELETE | `/paquetes/:id` | Eliminar (borrado lógico) | 200, 404 |
| POST | `/seguimientos` | Registrar movimiento (actualiza el estado del paquete) | 201, 400, 404 |
| GET | `/seguimientos` | Historial (filtro opcional `?paqueteId=`) | 200 |
| GET | `/docs` | Swagger | 200 |

### Filtros y paginación del listado de paquetes

```
GET /paquetes?page=1&pageSize=10&estado=EN_TRANSITO&agenciaDestinoId=2&clienteRemitenteId=1&tarifaId=1&codigo=ENC
```

Respuesta:

```json
{
  "data": [ ... ],
  "meta": { "total": 3, "page": 1, "pageSize": 10, "totalPages": 1 }
}
```

---

## 🧪 Probar con Postman

1. Importa la colección `postman/Encomiendas.postman_collection.json`.
2. Define la variable de entorno `baseUrl = http://localhost:3151`.
3. Ejecuta las peticiones **en este orden** (así las relaciones quedan encadenadas):

```
1. Agencias → 2. Clientes → 3. Tarifas → 4. Repartidores → 5. Paquetes → 6. Seguimientos
```

Al crear un `paquete` envías `agenciaOrigenId`, `agenciaDestinoId`, `clienteRemitenteId` y `tarifaId`
y el costo se calcula solo (`tarifa.precioBase × peso`). Al registrar un `seguimiento`, el estado del paquete se actualiza.

> Todo se carga desde Postman; nada se inserta a mano en pgAdmin.

---

## 📁 Estructura del proyecto

```
src/
├── main.ts                    # Bootstrap: ValidationPipe global, Swagger, puerto 3151
├── app.module.ts              # Módulo raíz
├── common/
│   ├── dto/paginacion.dto.ts  # page y pageSize validados
│   ├── enums/estado-paquete.enum.ts
│   └── helpers/db-error.helper.ts  # 23505 -> 409, etc.
├── drizzle/
│   ├── drizzle.module.ts      # DrizzleModule (provee la conexión)
│   ├── drizzle.service.ts     # DrizzleService (pool de pg + migraciones al arrancar)
│   ├── migrations/            # SQL generado con drizzle-kit
│   └── Schema/                # Una tabla por archivo + relaciones
│       ├── agencia.ts
│       ├── cliente.ts
│       ├── repartidor.ts
│       ├── tarifa.ts
│       ├── paquete.ts
│       ├── seguimiento.ts
│       ├── relations.ts
│       └── index.ts
└── modules/                   # Un módulo por tabla
    ├── agencias/              # CRUD completo
    ├── clientes/              # CRUD completo
    ├── paquetes/              # CRUD completo + filtros/paginación
    ├── tarifas/               # crear y listar
    ├── repartidores/          # crear y listar
    └── seguimientos/          # crear y listar
```

---

## 🖥️ Comandos útiles

```bash
pnpm start:dev      # desarrollo con watch
pnpm build          # compilar a dist/
pnpm start:prod     # node dist/main
pnpm db:generate    # generar migración desde el schema
pnpm db:migrate     # aplicar migraciones
pnpm db:studio      # abrir Drizzle Studio (opcional)
```

---

## 🚢 Entrega (GitHub)

Al subir el proyecto a GitHub:

- ✅ Se sube `node_modules/` **NO** (ignorado)
- ✅ Se sube `.env` **NO** (ignorado)
- ✅ Se sube `.env.example` **SÍ**
- ✅ Se sube `dist/` **NO** (ignorado)
