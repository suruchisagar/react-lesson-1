1.What is React?
        React is a JavaScript library for building UI (User Interfaces).Created by Facebook (Meta).Used to build single-page applications (SPA).Helps you build UI using components.Very fast because it uses a virtual DOM.
        React makes it easy to build apps like:Instagram,Facebook,Netflix,Swiggy,Zomato


2.Why Do We Use React?
        1️.Component-Based Architecture:You break your UI into reusable components.Example:Header,Sidebar,Login form,Product card
        You write them once → use them anywhere.

        2.Very Fast (Virtual DOM):React updates only the changed part of the screen — not the whole page.
        Result → Better performance and smooth UI.

        3.Reusable Code: Components can be used many times → saves time.

        4.Huge Community & Support: Millions of developers use React.If you get stuck, solutions already exist.

        5.Works Everywhere: React is not only for websites.
        You can build:
        Mobile apps using React Native.
        Desktop apps using Electron.
        Web apps through React + Vite/Next.js


3.What is SPA?
    A SPA, or Single Page Application, is a web application that loads one main HTML page and updates the content dynamically without refreshing the entire page. Instead of the browser requesting new pages from the server, JavaScript updates only the required parts of the UI. This makes the app faster and provides a smooth, app-like experience. Technologies like React, Angular, and Vue are commonly used to build SPAs.

    What happens normally on websites?

    In old/traditional websites:

    When you click a link →he entire page refreshes
    Browser asks server for a new HTML file every time.This makes the site slow.
     What is SPA?

        A Single Page Application (SPA) is a website that:
        Loads only ONE HTML page at the beginning
        After that, no full page reloads happen
        Only small parts of the page update using JavaScript
        This makes the website super fast — like using a mobile app.

        Example You Already Know: Instagram,Facebook,YouTube,Twitter,Gmail
        Notice how these apps don’t reload the whole page when you open posts, scroll, or navigate.
        That is SPA.


4.What is jsx?
        A JSX file is simply a JavaScript file that contains JSX syntax — meaning JavaScript + HTML together.
        Its extension is usually:

        .jsx  or  .tsx (for TypeScript)

        What is a JSX File? (Simple Explanation)
            A JSX file is a React component file where you write:
            HTML-like code (JSX)
            JavaScript logic
            React component structure
            Example: App.jsx, Header.jsx, Navbar.jsx, etc.

        Example of a JSX File (App.jsx)
                function App() {
                return (
                    <div>
                    <h1>Hello from JSX file!</h1>
                    </div>
                );
                }

                export default App;
        This looks like HTML but is actually JSX, and it gets converted into JavaScript.

        Why do we use .jsx files?
            1. To write components cleanly:
            React uses component-based architecture, and each component is usually placed in its own JSX file.

            2. To write HTML + JavaScript together:
            JSX allows us to combine UI and logic in one place.

            3. Better readability:
            JSX makes code look like HTML, which is easy for developers.

5.What is App.jsx?

            App.jsx is the main React component of your application.
            It acts like the root component, meaning:
            All other components are imported inside it
            It controls the main layout of the app
            It displays the UI on the screen

            When you create a React project using Vite or CRA, you always get:
            src/
            ├── App.jsx
            └── main.jsx

            How App.jsx Works in React
                    main.jsx renders App.jsx into the browser:

                    main.jsx

                    import React from 'react'
                    import ReactDOM from 'react-dom/client'
                    import App from './App.jsx'

                    ReactDOM.createRoot(document.getElementById('root')).render(
                    <App />
                    )


                    So whatever you write inside App.jsx appears on the screen.
            
            App.jsx is the root component of a React application. It contains the main UI structure and imports other components. It is rendered into the DOM through main.jsx. All major application logic and routing typically start from App.jsx.

            Why Do We Use App.jsx?

                ✔ Acts as the entry point of UI
                ✔ Holds all your page structure
                ✔ You can import other components into it
6.What Are Components in React?
            A component is a reusable piece of UI.
            You can think of components like Lego blocks:
            Header
            Footer
            Navbar
            Button
            Card
            Login Form

            Each of these is a component.
            React apps are built by combining many small components.

            🎯 Why Components?
                    ✔ Reusable
                    ✔ Easy to manage
                    ✔ Cleaner code
                    ✔ Helps break UI into small pieces


7.Functional Components

        These are simple JavaScript functions that return JSX.

        Example:

        function Welcome() {
        return <h1>Hello, this is a component!</h1>;
        }

        export default Welcome;


        Use:

        <Welcome />

8.What Are Props in React?

        Props (short for “properties”) are a way to pass data from one component to another, usually from parent to child.

        Think of props like arguments passed to a function.


9.What is conditional rendering?
        Conditional Rendering in React means displaying different UI based on conditions. React uses normal JavaScript conditional logic like if-else, ternary operators, and logical && to decide what to render. It allows us to show or hide elements dynamically based on state or props.
        
        How many ways can you do conditional rendering?”

        Answer:

        Using if-else, ternary operator, logical AND (&&), and functions that return JSX.

        Conditional Rendering = showing something on the screen only when a condition is true.

            Just like using:

            if

            else

            ? : (ternary)

            &&

            in normal JavaScript.

            React just uses JavaScript conditions inside JSX.


            Why Do We Need Conditional Rendering?

            Example use cases:

            ✔ Show login button only when user is not logged in
            ✔ Show loading spinner while data is loading
            ✔ Show “No results found” if list is empty
            ✔ Show different UI based on user role


            METHOD 1 — Using if-else (Outside JSX)

                Simple and clear.

                function App() {
                const isLoggedIn = false;

                if (isLoggedIn) {
                    return <h1>Welcome User</h1>;
                }

                return <h1>Please Log In</h1>;
                }

            METHOD 2 — Using Ternary Operator (Inside JSX)

                Very common in React.

                function App() {
                const isLoggedIn = true;

                return (
                    <div>
                    {isLoggedIn ? <h1>Welcome User</h1> : <h1>Please Log In</h1>}
                    </div>
                );
                }


                ✔ Best when you want two outcomes.

            METHOD 3 — Using && Operator

                For showing something only when condition is true.

                function App() {
                const showMessage = true;

                return (
                    <div>
                    {showMessage && <h2>This message is visible</h2>}
                    </div>
                );
                }


                ✔ BEST when there is no else part.

            METHOD 4 — Using if-else with Return Values

                Used for different UI blocks.

                function App() {
                const age = 17;

                if (age >= 18) {
                    return <h1>Adult</h1>;
                } else {
                    return <h1>Minor</h1>;
                }
                }

            METHOD 5 — Using Functions to Return JSX

                Clean for complex logic.

                function getMessage(role) {
                if (role === "admin") return <h1>Admin Panel</h1>;
                if (role === "user") return <h1>User Dashboard</h1>;
                return <h1>Guest Page</h1>;
                }

                function App() {
                return getMessage("admin");
                }


10.What Are Lists in React?

                A list in React simply means displaying multiple items on the screen using arrays + JSX.

                Example:
                Showing a list of students, products, tasks, etc.

                Why do we need lists?
                Because we often need to display repeating UI, like:
                List of users
                Items in a cart
                Comments
                Product cards
                Instead of writing multiple <div> manually, we loop using .map().

                Step 1: Basic List Example
                Array:
                const fruits = ["Apple", "Banana", "Mango"];

                Display in React:
                function App() {
                return (
                    <div>
                    {fruits.map((item) => (
                        <p>{item}</p>
                    ))}
                    </div>
                );
                }

11.What Are Keys in React?
                A key is a unique identifier for each item in a list.

                React uses keys to:

                ✔ Track items
                ✔ Update lists efficiently
                ✔ Avoid unnecessary re-renders

                Why are keys important?
                React needs keys so it can understand:
                Which item was added
                Which item was removed
                Which item changed
                Without keys, React gets confused.

                What happens if you don't use keys?
                React shows a warning:
                Warning: Each child in a list should have a unique "key" prop.

                And list updates may behave incorrectly.

                Step 2: List With Keys (Correct Way)
                const fruits = ["Apple", "Banana", "Mango"];

                function App() {
                return (
                    <div>
                    {fruits.map((item, index) => (
                        <p key={index}>{item}</p>
                    ))}
                    </div>
                );
                }


                Should you use index as key?

                        ✔ Yes → only if list never changes
                        ❌ No → if list items may:

                        Reorder
                        Add
                        Remove
                        Better: use a unique ID from data.