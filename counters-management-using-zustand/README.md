# Counters Management (Zustand)

This project demonstrates how to manage global state in a React application using **Zustand**. It features multiple counter instances that stay in sync because they all consume the same centralized store.

## Project Structure

- **src/App.jsx**: The main entry point that sets up the routing configuration using `react-router`.
- **src/main.jsx**: Standard React entry point that mounts the application into the DOM.
- **src/components/**:
  - **Header.jsx**: A navigation bar with links to different parts of the app.
  - **Home.jsx**: The main page displaying multiple counter blocks, all linked to the Zustand store.
  - **RootLayout.jsx**: A wrapper component that provides a consistent layout (header + content area) across all pages.
- **src/stores/**:
  - **useCounterStore.js**: The Zustand store definition containing the `newCounter` state and actions like `increment`, `decrement`, and `reset`.

## Key Features

- **Centralized State**: Any change made to one counter instance is immediately reflected across all others.
- **Modern Routing**: Uses `createBrowserRouter` for a clean and efficient navigation experience.
- **Clean UI**: Built with Tailwind CSS for a responsive and modern look.
