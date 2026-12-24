# Eco-Play

A basketball game that collects plastic bottle caps. Each cap thrown into the hoop is counted, and the total appears on a display above it.

Eco-Play (also called Cap-Dunk in parts of the code) was our final course project. The idea is to teach recycling to children and teenagers through a game instead of a talk. The collected caps go to the Rotary Club, which turns them into benefits for the community, such as wheelchairs and pet food.

![The machine: a cardboard ramp with a small basketball hoop and a display that shows the number of caps](https://github.com/user-attachments/assets/596fe6e2-0a10-4436-b61d-029d15983568)

## What we built

- **The machine:** a cardboard and PVC pipe prototype with a hoop, a sensor that detects each cap and an LED display with the count. The Arduino code is in [EcoPlay-Arduino](https://github.com/victor-lis-bronzo/EcoPlay-Arduino).
- **This repository:** a landing page about the project, and a panel to register institutions, their machines (called controllers) and the operators, and to follow how many caps each institution collected.

| Inside | Back |
| --- | --- |
| ![Arduino, wires and a pot with caps under the ramp](https://github.com/user-attachments/assets/d897ed9e-49d4-464f-97ff-3b1350fda707) | ![Back of the machine, with the ramp and the column of the display](https://github.com/user-attachments/assets/423e0eca-b6f0-489d-8be0-54534eb14e92) |

## Architecture

```mermaid
flowchart LR
    D[Device] -- "controller/CODE/increment" --> B[MQTT broker]
    B -- "controller/CODE/count" --> D
    B <--> A["API (Fastify)"]
    A <--> P[(PostgreSQL)]
    W["Web (Next.js)"] -- REST --> A
```

1. The device publishes to `controller/<code>/increment` for each cap.
2. The API is subscribed to that topic. It checks that the controller exists and stores one row per cap.
3. The web panel reads the totals from the API and can refresh them every 5 seconds.
4. An operator can send the stored total, or zero, back to the display through `controller/<code>/count`.

**What is missing between the two repositories:** the sketch in EcoPlay-Arduino counts caps on its own and has no network code. The API side of the MQTT integration is here, but the device firmware that uses it is not published in either repository.

## Stack

- **`backend/`**: Fastify 5, Prisma 6 with PostgreSQL, MQTT.js, Zod, JWT. See [backend/readme.md](backend/readme.md).
- **`web/`**: Next.js 15, React 19, Tailwind CSS 4, Radix UI, TanStack Query, Framer Motion.

## Running it

Start the API first, following [backend/readme.md](backend/readme.md). Then create `web/.env`:

```bash
NEXT_PUBLIC_API_URL=http://localhost:3344
SECRET_JWT_KEY=        # the same value as JWT_SECRET_KEY in backend/.env
```

And start the web app at `http://localhost:3000`:

```bash
cd web
pnpm install
pnpm dev
```

## Team

**Students:** [Karlos Eduardo](https://www.linkedin.com/in/karlos-eduardo-marques-araujo-de-moraes-2b531b293/), [Miguel Rosillo](https://www.linkedin.com/in/miguel-rosillo-8534a8294/), [Pedro Henrique](https://www.linkedin.com/in/pedro-henrique-moraes-samsonas-4a0b3a29a/) and [Victor Lis Bronzo](https://www.linkedin.com/in/victor-lis-bronzo/)

**Advisors:** [Kátia Maria Teruco Fushita](https://www.linkedin.com/in/katia-fushita-180522160/) and [Márcio Yugi Tokunaga](https://www.linkedin.com/in/marcio-yuji-tokunaga-3aba8016/)
