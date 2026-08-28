# Hospital Appointment API

Node.js + TypeScript + Prisma + PostgreSQL CRUD module for patients, doctors, and appointments.

## Setup

1. Create a PostgreSQL database named `hospital_api`.
2. Copy `.env.example` to `.env` and update the PostgreSQL credentials.
3. Install dependencies:

```bash
npm install
```

4. If the database tables already exist from the lesson DDL, introspect them:

```bash
npx prisma db pull
```

Then ensure `prisma/schema.prisma` keeps the cleaned PascalCase/camelCase mapping shown in this repository.

5. Generate Prisma Client:

```bash
npx prisma generate
```

6. Seed:

```bash
npx prisma db seed
```

7. Run the CRUD test:

```bash
npx ts-node src/test.ts
```

## Expected database columns

The cleaned schema maps:
- `patients` -> `Patient`
- `doctors` -> `Doctor`
- `appointments` -> `Appointment`
- `patient_id` -> `patientId`
- `doctor_id` -> `doctorId`
- `scheduled_at` -> `scheduledAt`

Date types preserve `@db.Date` and `@db.Timestamp(6)`.

## Important

`.env` is ignored by Git. Never commit your actual database credentials.

## Done By Skullhead835
