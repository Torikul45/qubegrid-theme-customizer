# QubeGrid – E-commerce Theme Customizer

A responsive e-commerce theme customization dashboard built with **Next.js, React, TypeScript, and Tailwind CSS**.

QubeGrid allows users to customize an online store's appearance through a settings dashboard with a live preview. Changes are reflected instantly in the storefront preview.

## Features

### General Settings
- Customize store name.
- Change primary and secondary colors.
- Select font family.
- Reusable dynamic form component.

### Header Settings
- Customize navigation items.
- Reorder navigation items using drag and drop.
- Toggle announcement bar visibility.

### Hero Section
- Customize hero heading and subheading.
- Set background image URL.
- Upload a local hero image with preview.
- Customize button text and URL.
- Enable or disable the hero section.

### Featured Products
- Customize section heading.
- Select the number of products.
- Choose predefined products.
- Enable or disable the section.

### Footer Settings
- Customize footer description.
- Add social media links.
- Customize copyright text.

### Additional Features
- Live storefront preview.
- Desktop and mobile preview modes.
- Save settings using browser localStorage.
- Discard unsaved changes with confirmation.
- Undo and redo customization changes.
- Smooth preview transitions.
- Responsive dashboard layout.

## Technologies Used

- Next.js
- React
- TypeScript
- Tailwind CSS
- React Hooks
- HTML
- CSS
- Browser localStorage API

## Project Structure

```text
src/
├── app/
│   ├── page.tsx
│   ├── globals.css
│   └── layout.tsx
│
└── components/
    ├── Sidebar.tsx
    ├── DashboardHeader.tsx
    ├── SettingsPanel.tsx
    ├── StorePreview.tsx
    ├── FeaturedProductsSettings.tsx
    └── DynamicForm.tsx
```

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/Torikul45/qubegrid-theme-customizer
```

### 2. Navigate to the project directory

```bash
cd qubegrid-theme-customizer
```

### 3. Install dependencies

```bash
npm install
```

### 4. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## State Management

The application uses React Hooks to manage customization settings and preview states.

- `useState` manages store settings, active tabs, preview mode, and uploaded image state.
- `useEffect` handles settings persistence and history updates.
- `useRef` helps manage undo/redo history.
- - Props pass customization data between reusable components.
## Live Demo

[View Live Website](https://qubegrid-theme-customizer-tau.vercel.app/)