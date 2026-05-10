# Auth Screens – Expo SDK 55

Modern authentication UI built with:

- Expo SDK 55
- Expo Router
- React Native
- TypeScript
- Modular architecture
- Reusable UI components

---

# Preview

![App Screenshot](./Screenshot%202026-05-10%20162124.png)

---

# Features

- Modern authentication UI
- Reusable button system
- Reusable input fields
- Password visibility toggle
- Expo Router support
- Modular scalable architecture
- TypeScript support
- Poppins font integration
- Responsive layout

---

# Tech Stack

- React Native
- Expo SDK 55
- Expo Router
- TypeScript
- Expo Vector Icons
- Expo Google Fonts

---

# Project Structure

```txt
src/
├── app/
│   ├── _layout.tsx
│   └── index.tsx
│
├── components/
│   ├── button/
│   └── customInputField/
│
├── constants/
│
├── libs/
│
└── modules/
    └── signin/
        ├── form.tsx
        ├── headerArea.tsx
        ├── socialArea.tsx
        └── index.tsx
```

---

# Why This Structure?

This project follows a **modular feature-based architecture**.

Instead of placing all screens, components, hooks, and services globally, each feature keeps its own logic together.

Example:

```txt
modules/signin/
```

contains:
- sign-in UI
- sign-in components
- sign-in logic

This approach helps with:

- scalability
- cleaner code organization
- easier maintenance
- better team collaboration
- easier refactoring

---

# Folder Explanation

## `app/`

Handled by Expo Router.

Contains only route files.

Example:

```txt
app/index.tsx
```

keeps routing separate from business logic.

---

## `components/`

Contains reusable global UI components.

Example:
- Button
- Input
- Modal
- Loader

These components can be reused across the entire app.

---

## `modules/`

Contains feature-specific code.

Example:

```txt
modules/signin/
```

Only sign-in related logic lives there.

This prevents unrelated features from becoming mixed together.

---

## `constants/`

Stores shared constants such as:
- colors
- spacing
- fonts
- theme values

---

## `libs/`

Contains shared utilities and libraries.

Example:
- axios setup
- storage helpers
- API clients

---

# Installation

Clone the repository:

```bash
git clone <your-repository-url>
```

Move into the project:

```bash
cd auth-screens
```

Install dependencies:

```bash
npm install
```

# Running the Project

Start the development server:

```bash
npx expo start
```

Then:

- Press `a` → Open Android emulator
- Press `i` → Open iOS simulator
- Scan QR code → Open on physical device using Expo Go

---

# Font Setup

Fonts are loaded globally inside:

```txt
src/app/_layout.tsx
```

Example:

```tsx
useFonts({
  Poppins_400Regular,
  Poppins_500Medium,
  Poppins_600SemiBold,
  Poppins_700Bold,
})
```

Loading fonts globally prevents reloading fonts inside every component.

---

# Reusable Components

## CustomButton

Supports:
- multiple variants
- multiple sizes
- loading state
- disabled state
- icon support

---

## CustomInputField

Supports:
- icons
- secure password input
- password visibility toggle
- controlled inputs

---

# Expo Router Integration

Thin route approach:

```tsx
// src/app/index.tsx

import SignInScreen from "@/modules/signin";

export default function Home() {
  return <SignInScreen />;
}
```

The route file only handles navigation.

Actual feature logic remains modular.

---

# Notes

- Avoid using `fontWeight` with custom fonts.
- Load fonts globally instead of inside components.

---

# Future Improvements

- Authentication API integration
- Zustand/Redux store
- Form validation
- Theme system
- Social login integration
- Animations

