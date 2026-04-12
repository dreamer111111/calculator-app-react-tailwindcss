# 🧮 Modern Calculator App

A precision-built, professional calculator application featuring a multi-theme interface and advanced mathematical logic. This project was developed to demonstrate a deep understanding of **React Component Architecture**, **State Synchronization**, and **Tailwind CSS v4** styling systems.

![Image of Calculator UI showcasing different themes]

## 🚀 Key Features

* **Three High-Contrast Themes**: A custom-built theme switcher allows users to toggle between "Deep Ocean," "Light Sand," and "Cyber Purple" palettes.
* **Persistent Logic**: Implements a sophisticated "History Line" display that tracks the previous operand and active operator during calculations.
* **Precision Math**: Handles floating-point arithmetic with precision using fixed-decimal logic to prevent common JavaScript rounding errors (e.g., `0.1 + 0.2`).
* **Responsive Design**: A fully fluid grid layout that transitions seamlessly from mobile screens to desktop monitors.
* **Interactive UI**: Animated buttons with 3D "push" effects and responsive state transitions.

## Screenshots
[./design/screenshot.png]

## Live Link

Solution URL: [https://github.com/dreamer111111/calculator-app-react-tailwindcss]
Live Site URL: [https://calculator-app-react-tailwindcss-glz44esxr.vercel.app/]

## 🛠️ Technical Stack

* **Framework**: [React](https://react.dev/) (Functional Components & Hooks)
* **Styling**: [Tailwind CSS v4](https://tailwindcss.com/) (using CSS Variables for dynamic theming)
* **State Management**: Custom React Hook (`useCalculator`) utilizing a "State Machine" pattern for robust input handling.
* **Fonts**: [League Spartan](https://fonts.google.com/specimen/League+Spartan) (via Google Fonts)

## 🏗️ Architecture & Logic

This project follows the **D.R.Y (Don't Repeat Yourself)** principle and emphasizes **Separation of Concerns**:

### 1. The "Engine" (`useCalculator.js`)
Instead of simple state updates, this project uses a structured logic flow to handle inputs:
- **Active Input**: Manages the number currently being typed.
- **The Vault**: Stores the previous operand when an operator is selected.
- **The Bridge**: Remembers the active math operation.
- **Overwrite Logic**: Intelligent state handling to determine when to start a new number vs. appending to an existing one.

### 2. Dynamic Theming
Leverages the Power of Tailwind v4 and CSS Attributes. The application synchronizes React state with the global DOM using `useEffect` to update a `data-theme` attribute on the HTML root, allowing for instant, zero-refresh color swaps.

## 📖 What I Learned

* **Advanced React Hooks**: Mastered the use of `useEffect` for DOM synchronization and `useState` for managing complex mathematical states.
* **RegEx Logic**: Implemented complex Regular Expressions for real-time digit formatting (e.g., adding commas to thousands).
* **CSS Grid Mastery**: Built a flexible 5-row keypad using Tailwind's `grid-cols-4` and `col-span-2` utilities.
* **UI/UX Best Practices**: Focused on the "Active" state of buttons to provide physical-feeling haptic feedback through visual transitions.

## 🚀 Getting Started

1.  Clone the repository:
    ```bash
    git clone https://github.com/your-username/calculator-app.git
    ```
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Start the development server:
    ```bash
    npm run dev
    ```

---
*Created as part of my Front-End Engineering journey. Open to feedback and collaboration!*
## Author

Frontend Mentor - @dreamer111111 [https://www.frontendmentor.io/profile/dreamer111111] Twitter - Rudro Roy [https://x.com/royrudro032]