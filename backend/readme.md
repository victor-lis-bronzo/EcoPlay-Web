# Eco-Play API

REST API of Eco-Play, built with Fastify, Prisma (PostgreSQL) and Zod. It also connects to an MQTT broker to receive the caps counted by the devices. The [main README](../README.md) explains the project.

## Data

| Model | What it is |
| --- | --- |
| `Institution` | Place that has one or more machines |
| `Controller` | A machine, identified by a `code` that the API generates and that is also used in the MQTT topics |
| `BottleCap` | One row for each collected cap |
| `Operator` | User of the panel, `USER` or `ADMIN` |

## Routes

All routes need a `Bearer` token, except `/auth`. Swagger is at `/docs`.

| Prefix | What it does |
| --- | --- |
| `/auth` | Sign in, sign out and verify a password |
| `/users` | Operators |
| `/institutions` | Institutions |
| `/controllers` | Controllers |
| `/bottle-caps` | Register a cap, read the totals, send the total to a device |

## MQTT

| Topic | Direction | Message |
| --- | --- | --- |
| `controller/<code>/increment` | device to API | one cap; the content is only logged |
| `controller/<code>/online` | device to API | `online` or another value; only logged |
| `controller/<code>/count` | API to device | the total to show on the display |

## Running

You need Node.js, pnpm, a PostgreSQL database and an MQTT broker. Create `.env`:

```bash
DATABASE_URL=
PORT=3344
JWT_SECRET_KEY=
MQTT_BROKER=           # for example mqtt://localhost:1883
MQTT_USERNAME=
MQTT_PASSWORD=
ADMIN_USERNAME=        # admin created on the first start
ADMIN_PASSWORD=
```

```bash
pnpm install
pnpm generate       # Prisma client
pnpm migrate dev    # database tables
pnpm dev
```
