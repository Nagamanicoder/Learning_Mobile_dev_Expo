Saying React Native styling is **"CSS-inspired, not actual CSS"** means it borrows CSS property names so web developers feel familiar, but under the hood it uses JavaScript objects to control native mobile UI components rather than a web browser's rendering engine.

Because there is no HTML DOM or browser engine in React Native, styles work differently in several key ways:

## 1. Syntax: JavaScript Objects vs. Stylesheets

Instead of .css files with selectors, you write styles using StyleSheet.create() with camelCase property names.
• Web CSS: background-color: #ffffff; font-size: 16px;
• React Native: backgroundColor: '#ffffff', fontSize: 16 (Notice numbers are unitless, representing density-independent pixels).

## 2. No "Cascading" (Inheritance)

The "C" in CSS stands for Cascading, meaning styles flow down from parent elements to children. React Native does not cascade styles.
• Setting color: 'red' on a <View> will not make the <Text> inside it red. You must style each <Text> component directly (though <Text> nested inside another <Text> will inherit styles).

## 3. Layout Engine Differences (Flexbox Defaults)

React Native uses a layout engine called Yoga that implements Flexbox, which behaves slightly differently than web Flexbox:
• flexDirection defaults to 'column' (top-to-bottom) instead of 'row' (left-to-right) on the web.
• Everything uses Flexbox by default; there is no display: block, inline, or CSS Grid.

## 4. Missing CSS Features

Because native iOS and Android views don't support every web feature out of the box, many common CSS tools don't exist natively:
• No pseudo-classes or selectors: Things like :hover, :focus, :nth-child, or media queries (@media) do not exist in standard stylesheets. Interactions and responsive layouts are handled via JavaScript state, hooks (like useWindowDimensions), or component props (like <Pressable>).
• Limited shorthand: Shorthands like border: 1px solid black don't work; you have to split them into borderWidth: 1, borderStyle: 'solid', and borderColor: 'black'.

