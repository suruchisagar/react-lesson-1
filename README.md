# React Notes

## 1. What is React?
React is a **JavaScript library** for building **User Interfaces (UI)**.  
It was created by **Facebook (Meta)**.

React is mainly used to build **Single Page Applications (SPAs)** and helps you create UI using **components**.  
It is very fast because it uses a **Virtual DOM**.

React makes it easy to build apps like:

- Instagram  
- Facebook  
- Netflix  
- Swiggy  
- Zomato  

---

## 2. Why Do We Use React?

### 1. Component-Based Architecture
You break your UI into reusable components like:

- Header  
- Sidebar  
- Login Form  
- Product Card  

Write them once → use anywhere.

---

### 2. Very Fast (Virtual DOM)
React updates **only the changed part** of the screen — not the entire page.  
Result → Better performance and smooth UI.

---

### 3. Reusable Code  
Components can be reused → saves time.

---

### 4. Huge Community & Support  
Millions of developers use React.  
If you get stuck, solutions already exist.

---

### 5. Works Everywhere  
React is not only for websites. You can build:

- Mobile apps using **React Native**  
- Desktop apps using **Electron**  
- Web apps using **React + Vite / Next.js**

---

## 3. What is SPA (Single Page Application)?

A **SPA** is a web application that loads **one main HTML page** and updates content **without refreshing the page**.  
JavaScript updates only the required parts of the UI.

### How Traditional Websites Work
- Every click → entire page reloads  
- Browser requests a new HTML file each time  
- Slow user experience  

### How SPAs Work
A SPA:

- Loads only ONE HTML page initially  
- Updates parts of the page using JavaScript  
- No full-page reloads  

### SPA Examples
- Instagram  
- Facebook  
- YouTube  
- Twitter  
- Gmail  

These apps update content instantly without reloading.

---

## 4. What is JSX?

JSX = **JavaScript + HTML syntax** combined.

File extensions:

- `.jsx`
- `.tsx` (TypeScript)

JSX allows you to write:

- HTML-like UI structure  
- JavaScript logic  
- React component code  

### Example (`App.jsx`)
```jsx
function App() {
  return (
    <div>
      <h1>Hello from JSX file!</h1>
    </div>
  );
}

export default App;


Why Use JSX?

Cleaner component structure

Write HTML + JavaScript together

Better readability

5. What is App.jsx?

App.jsx is the main/root component of a React project.
All other components are imported inside it.

Typical React project structure:

src/
├── App.jsx
└── main.jsx

How App.jsx Works

main.jsx renders the App component:

import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'

ReactDOM.createRoot(document.getElementById('root')).render(
  <App />
)


Everything inside App.jsx appears on the screen.

Why App.jsx?

✔ Entry point of UI
✔ Holds main layout
✔ Imports all other components

6. What Are Components in React?

A component is a reusable piece of UI.

Examples:

Header

Footer

Navbar

Button

Card

Login Form

React apps are created by combining many small components.

Benefits

✔ Reusable
✔ Easy to manage
✔ Cleaner code
✔ Break UI into small parts

7. Functional Components

A functional component is a JavaScript function that returns JSX.

Example
function Welcome() {
  return <h1>Hello, this is a component!</h1>;
}

export default Welcome;


Usage:

<Welcome />

8. What Are Props in React?

Props (short for properties) allow you to pass data from parent to child components.

They work like function arguments.

9. What is Conditional Rendering?

Conditional rendering means displaying UI based on conditions.

React supports JavaScript logic like:

if

else

ternary (? :)

logical AND (&&)

Why Use Conditional Rendering?

✔ Show login button when user is not logged in
✔ Show loader while fetching data
✔ Show message if list is empty
✔ Show UI based on user role

Method 1 — if-else
function App() {
  const isLoggedIn = false;

  if (isLoggedIn) return <h1>Welcome User</h1>;
  return <h1>Please Log In</h1>;
}

Method 2 — Ternary Operator
{isLoggedIn ? <h1>Welcome User</h1> : <h1>Please Log In</h1>}

Method 3 — Logical AND (&&)
{showMessage && <h2>This message is visible</h2>}

Method 4 — Functions Returning JSX
function getMessage(role) {
  if (role === "admin") return <h1>Admin Panel</h1>;
  if (role === "user") return <h1>User Dashboard</h1>;
  return <h1>Guest Page</h1>;
}

function App() {
  return getMessage("admin");
}

10. What Are Lists in React?

Lists help display multiple items using arrays + JSX.

Example
const fruits = ["Apple", "Banana", "Mango"];

function App() {
  return (
    <div>
      {fruits.map((item) => (
        <p>{item}</p>
      ))}
    </div>
  );
}

11. What Are Keys in React?

A key is a unique identifier for each item in a list.
React uses keys to:

✔ Track items
✔ Update lists efficiently
✔ Avoid unnecessary re-renders

Without keys:

React shows a warning:

Each child in a list should have a unique "key" prop.

Correct Example
{fruits.map((item, index) => (
  <p key={index}>{item}</p>
))}

Should You Use Index as a Key?

✔ Yes — if the list never changes
❌ No — if items may reorder, add, or remove

Better: use a unique ID from data.


