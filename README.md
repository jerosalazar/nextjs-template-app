# Next.js Starter Template 

A starter template built with Next.js 16, Clerk, drizzle, i18n and shadcn/ui components. This template provides everything you need to quickly bootstrap a web application with secure authentication, beautiful UI components, and best practices built-in. Forked and based on [this repo](https://github.com/fedilayoub/next-shadcn-clerk-starter)


## Overview

This starter template solves common authentication challenges and provides a solid foundation for building web applications. It includes:

- Basic sign in with Clerk
- Responsive and accessible UI components
- Dark/Light mode theming
- TypeScript support
- Modern development tools
- Drizzle DB ORM
- i18n with next-intl
- public/protected automatic routing with generate-protected-routes script


## Tech Stack

- **Framework**: Next.js 16
- **Authentication**: Clerk
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui + Radix UI primitives
- **Icons**: Lucide React
- **Theme**: next-themes for dark/light mode
- **Development**: TypeScript, ESLint
- **ORM**: Drizzle
- **I18n**: next-intl

## Getting Started

1. Clone the repository
2. (Optional) Remove remote origin
   ```bash
   git remote remove origin
   ```
3. Install dependencies:
   ```bash
   pnpm install
   ```
4. Set up your environment variables:
   Create a `.env.local` file with your Clerk credentials:
   ```
   NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=your_publishable_key
   CLERK_SECRET_KEY=your_secret_key
   DATABASE_URL=
   ```

5. Run the development server:
   ```bash
   pnpm run dev
   ```

## Available Scripts

- `pnpm run dev` - Starts development server with Turbopack
- `pnpm run generate:routes` - Generates a list of protected routes based on folder structure
- `pnpm run build` - Creates production build
- `pnpm run start` - Starts production server
- `pnpm run lint` - Runs ESLint

## License

This project is open source and available under the MIT license.

## Customization

### Spanish clerk sign in
With this code, the sign in component renders in spanish

```ts
// app/layout.tsx

...
<ClerkProvider localization={{
   ...esES,
   signIn: {
      ...esES.signIn,
      start: {
      title: "Iniciar sesión",
      subtitle: "Ingresa tu correo electrónico y contraseña para iniciar sesión",
      },
      password: {
      ...esES?.signIn?.password,
      subtitle: "Ingresa tu contraseña para iniciar sesión",
      },
   },
}}>
...
```