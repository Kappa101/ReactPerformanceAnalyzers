## Development Plan

This document outlines the development plan for the DevTools Locator Chrome extension.

### Core Logic

1.  **Source Map Parsing**:
    *   The next critical step is to implement the source map parsing logic in `background.js`.
    *   I need to find a suitable JavaScript library for parsing source maps (e.g., `source-map-js`).
    *   The logic should be able to fetch the source map file associated with a given script.

2.  **Element-to-Source Mapping**:
    *   Once the source map is parsed, I need to map the clicked DOM element to its original source code.
    *   This is the most challenging part. I might need to inspect the element's attributes, class names, and component hierarchy to find a reliable mapping strategy.
    *   For React applications, I can look for the `__reactFiber$` or `__reactProps$` properties on the DOM element to get component information.

3.  **Editor Integration**:
    *   After finding the source location, the extension should open the file in a code editor.
    *   I'll need to implement a configurable system that allows users to specify their editor's URL scheme (e.g., `vscode://file/{path}:{line}:{column}`).

### UI/UX

1.  **DevTools Panel**:
    *   The DevTools panel should be updated to display the located file path, line number, and a snippet of the source code.
    *   I should add a button to open the file in the editor.

2.  **Highlighting**:
    *   The element highlighting can be improved to be more visually appealing and less intrusive.
    *   I could add a tooltip that shows the element's tag and class name on hover.

### Testing

1.  **Unit Tests**:
    *   I need to write unit tests for the source map parsing and mapping logic.
    *   Testing different types of source maps (e.g., inline, external) is important.

2.  **End-to-End Tests**:
    *   I'll need to create a sample web page with a known source structure to test the entire workflow.
    *   The tests should simulate a user clicking on an element and verify that the correct source location is identified.

### Next Steps

1.  Implement the source map parsing logic.
2.  Develop a strategy for mapping DOM elements to source code.
3.  Build out the DevTools panel UI.
4.  Add editor integration.
5.  Write comprehensive tests.
