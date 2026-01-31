# Cat api

This is an app for request and save cats favorites

## Get started

1. Install dependencies

   ```bash
   npm install
   ```

2. Start the app

   ```bash
   npx expo start
   ```

3. Set envs variables for run app. Copy `.env.template` file and add the current variables

   ```bash
   cp .env.template .env
   ```

In the output, you'll find options to open the app in a

- [development build](https://docs.expo.dev/develop/development-builds/introduction/)
- [Android emulator](https://docs.expo.dev/workflow/android-studio-emulator/)
- [iOS simulator](https://docs.expo.dev/workflow/ios-simulator/)
- [Expo Go](https://expo.dev/go), a limited sandbox for trying out app development with Expo

You can start developing by editing the files inside the **app** directory. This project uses [file-based routing](https://docs.expo.dev/router/introduction).

## App Structure

```
├── src/
│  ├── core/                 # Tipos globales y constantes
│  │   └── entities/         # Interfaces de dominio (Item.ts)
│  ├── data/                 # Capa de datos (Implementaciones)
│  │   ├── services/         # Llamadas a API, LocalStorage, etc.
│  │   └── repositories/     # Lógica de decisión de datos (Single Source of Truth)
│  ├── context/              # Inyección de Dependencias (Context)
│  ├── views/                # Todo lo relacionado con UI
│  │   ├── components/       # Componentes reutilizables
│  │   └── viewmodels/       # Lógica de las pantallas (Hooks)
├── app/                     # Inyección de Dependencias (Context)
│   ├── index.tsx
│   ├── _layout.tsx
└──
```

## Demo

Some demo screenshots for app running

### Home Screen

![First Screenshot](assets/gifs/load_and_favorites.gif)

### Favorites Screen

![Second Screenshot](assets/gifs/favorites_and_token.gif)

## Expo documentation

### Get a fresh project

When you're ready, run:

```bash
npm run reset-project
```

This command will move the starter code to the **app-example** directory and create a blank **app** directory where you can start developing.

## Learn more

To learn more about developing your project with Expo, look at the following resources:

- [Expo documentation](https://docs.expo.dev/): Learn fundamentals, or go into advanced topics with our [guides](https://docs.expo.dev/guides).
- [Learn Expo tutorial](https://docs.expo.dev/tutorial/introduction/): Follow a step-by-step tutorial where you'll create a project that runs on Android, iOS, and the web.

## Join the community

Join our community of developers creating universal apps.

- [Expo on GitHub](https://github.com/expo/expo): View our open source platform and contribute.
- [Discord community](https://chat.expo.dev): Chat with Expo users and ask questions.
