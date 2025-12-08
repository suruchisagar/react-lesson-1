# React Notes

## 1. What is React?
React is a **JavaScript library** for building **User Interfaces (UI)**.  
It was created by **Facebook (Meta)**.

React is used to build **Single Page Applications (SPA)** and helps create UI using **components**.  
It is very fast because it uses a **Virtual DOM**.

React makes it easy to build apps like:
Instagram, Facebook, Netflix, Swiggy, Zomato

---

## 2. Why Do We Use React?

### 1️⃣ Component-Based Architecture
You break your UI into reusable components.  
Examples: Header, Sidebar, Login Form, Product Card  
Write once → use anywhere.

### 2️⃣ Very Fast (Virtual DOM)
React updates only the changed part of the screen — not the whole page.

### 3️⃣ Reusable Code
Components can be used multiple times → saves time.

### 4️⃣ Huge Community & Support
Millions of developers use React → easy to find solutions.

### 5️⃣ Works Everywhere
React can build:
- Mobile apps (React Native)
- Desktop apps (Electron)
- Web apps (React + Vite / Next.js)

---

## 3. What is SPA?
A **Single Page Application (SPA)** is a website that:

- Loads **one HTML page**
- Updates content dynamically without refreshing the entire page

### Traditional Websites:
- Every click reloads the page  
- Browser asks server for new HTML each time  
- Slow

### SPA:
- Loads one page initially  
- Only parts of the UI update  
- Super fast → like mobile apps

Examples: Instagram, Facebook, YouTube, Twitter, Gmail

---

## 4. What is JSX?
JSX = JavaScript + HTML together.

Used in files like `.jsx` or `.tsx`.

A JSX file contains:
- HTML-like syntax  
- JavaScript logic  
- Component structure  

### Example:
```jsx
function App() {
  return (
    <div>
      <h1>Hello from JSX!</h1>
    </div>
  );
}
export default App;
```

### Why JSX?
- Cleaner components  
- HTML + JS together  
- Better readability  

---

## 5. What is App.jsx?

`App.jsx` is the **root component** of a React app.

Other components are imported inside it.

### How App.jsx works:
```jsx
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'

ReactDOM.createRoot(document.getElementById('root')).render(<App />)
```

Whatever you write inside `App.jsx` appears on screen.

Why use App.jsx?
- Entry point of UI  
- Holds layout  
- Imports components  

---

## 6. What Are Components in React?

A component is a **reusable piece of UI**.

Examples:
Header, Footer, Navbar, Button, Card, Login Form

### Why components?
- Reusable  
- Easy to manage  
- Cleaner UI  
- Break UI into smaller pieces  

---

## 7. Functional Components
A functional component is a JS function that returns JSX.

### Example:
```jsx
function Welcome() {
  return <h1>Hello!</h1>;
}
export default Welcome;
```

Use it:
```jsx
<Welcome />
```

---

## 8. What Are Props?
Props = **properties**  
They allow data to be passed **from parent → child** components.  
They work like **function arguments**.

---

## 9. What is Conditional Rendering?

Conditional Rendering = show UI based on conditions.

React uses:
- if / else  
- ternary (`? :`)  
- logical AND (`&&`)

### Why?
- Show login only when user not logged in  
- Show loader while fetching data  
- Show “No results” when list empty  

### Methods:

#### 1. if-else
```jsx
if (isLoggedIn) return <h1>Welcome</h1>;
return <h1>Please Log In</h1>;
```

#### 2. Ternary
```jsx
{isLoggedIn ? <p>Hello</p> : <p>Login</p>}
```

#### 3. &&
```jsx
{show && <p>Visible</p>}
```

#### 4. Using functions
```jsx
function getUI(role) {
  if (role === "admin") return <h1>Admin</h1>;
  return <h1>User</h1>;
}
```

---

## 10. What Are Lists in React?

Lists display repeated UI using `.map()`.

### Example:
```jsx
const fruits = ["Apple", "Banana", "Mango"];

function App() {
  return (
    <div>
      {fruits.map(item => <p>{item}</p>)}
    </div>
  );
}
```

---

## 11. What Are Keys in React?

A **key** uniquely identifies each list item.

React uses keys to:
- Track items  
- Update lists efficiently  
- Prevent UI bugs  

### Warning if missing:
> Each child in a list should have a unique "key" prop.

### Correct Example:
```jsx
{fruits.map((item, index) => (
  <p key={index}>{item}</p>
))}
```

### When to use index as key?
✔ If list never changes  
❌ Not good if items are reordered/added/removed  
Better: use unique ID  
