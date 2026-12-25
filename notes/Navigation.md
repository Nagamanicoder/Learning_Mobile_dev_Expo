## Navigation Patterns
![alt text](image.png)


## Core Navigation Patterns

• **Stack Navigation** : Manages screens in a Last-In, First-Out (LIFO) pile. Pushing a new screen slides it onto the stack, and going back pops it off—ideal for sequential flows like viewing a product list and tapping into item details.

• **Tab Navigation** : Displays a persistent bar (usually at the bottom) that lets users switch immediately between distinct top-level sections of an app, such as Home, Search, and Profile.

• **Drawer Navigation** : Provides a hidden side menu that slides in from the left or right edge via a swipe gesture or header button, useful for housing secondary settings, filters, or numerous destinations without cluttering the screen.

• **Modal Navigation** : Presents a temporary screen or overlay on top of the current view to focus user attention on a specific, self-contained task (like creating a new post or confirming an action) before dismissing it.



## Popular Libraries

• **React Navigation** : The standard, component-based routing library for React Native that gives you full programmatic control over navigators.

• **Expo Router** : A file-based router built on top of React Navigation that automatically generates routes from your project's folder structure, similar to Next.js.


## Imperative vs. Declarative Navigation in React Router

## Imperative Navigation (using useNavigate)

Imperative navigation is when you trigger navigation programmatically through a **function or hook** like useNavigate. 
This approach is useful when navigation is **dependent on user actions, events, or some programmatic logic**.

When to Use **Imperative Navigation ?**

**Conditional Navigation**: When you need to navigate based on a certain condition or after an event (e.g., after form submission, authentication, etc.).

**Side Effects**: When navigation needs to happen as a side effect of some logic, such as after an API call or completing a background process.

**Custom Logic**: When you require custom logic before navigating (e.g., redirecting based on role or permission).


**Example with useNavigate**:

```
import { useNavigate } from 'react-router-dom';

const FormSubmit = () => {
  const navigate = useNavigate();

  const handleSubmit = () => {
    // Perform some action (e.g., API call)
    navigate('/dashboard'); // Navigate to another route imperatively
  };

  return <button onClick={handleSubmit}>Submit</button>;
};
```

## Declarative Navigation (using <Link> component)

**Declarative navigation is a more **static** approach** where you use React Router’s <Link> component to handle navigation. 
This method directly renders a link in the UI and React Router takes care of the navigation.

When to Use **Declarative Navigation?**

**Static Links**: When you have static, pre-defined routes that users can click on (e.g., navigation bars, menu links).

**SEO**: Using Link (Link component) instead of a (anchor tag) helps React Router manage single-page navigation without refreshing the page, which is ideal for SEO purposes and faster user experience.

**User Navigation** : Use it for any navigation that is based on user interaction, such as links in a header or footer, where the user is expected to click on them.

**Example with Link**:

```
import { Link } from 'react-router-dom';

const NavigationMenu = () => (
  <nav>
    <Link to="/home">Home</Link>
    <Link to="/about">About</Link>
  </nav>
);
```

## Key Differences

![alt text](image-1.png)

