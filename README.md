# Welcome to your Expo app 👋

This is an [Expo](https://expo.dev) project created with [`create-expo-app`](https://www.npmjs.com/package/create-expo-app).

## Get started

1. Install dependencies

   ```bash
   npm install
   ```

2. Start the app

   ```bash
   npx expo start
   ```

In the output, you'll find options to open the app in a

- [development build](https://docs.expo.dev/develop/development-builds/introduction/)
- [Android emulator](https://docs.expo.dev/workflow/android-studio-emulator/)
- [iOS simulator](https://docs.expo.dev/workflow/ios-simulator/)
- [Expo Go](https://expo.dev/go), a limited sandbox for trying out app development with Expo

You can start developing by editing the files inside the **app** directory. This project uses [file-based routing](https://docs.expo.dev/router/introduction).

## Get a fresh project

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

---------------ROUTING-----------------

app
--index.tsx //login
private
--layout.tsx // navigator

<!-- create your pages here, be sure to create _layout.tsx if you add new folder -->

profle

<!--  be sure to add hooks folder, this is where your react query lives
query -->

hooks
-mutation
--index
--\_layout
user_management
--index
--layout
utils

-ReactQueryProvider

<!-- this is where your axios instantiation lives -->

-Api.ts
store

<!-- slices for your zustand -->

UserSlice

<!-- boundStore for your slices -->

store
constants

<!-- Put your svg files here, convert svg to React component using SVGR -->

svgs

<!-- store your query keys here -->

-queryKeys

Final folder structure

app
index.tsx
\_layout.tsx
private
\_layout.tsx
(profile)
index.tsx
\_layout.tsx
(user_management)
index.tsx
\_layout.tsx

RUN json-server --watch db.json to test react query
