# Functionalities of Board Library

This table details the functionalities of the `ng-hub-ui-board` library and indicates which ones are covered by interactive examples.

## Kanban Board (`hub-ui-board`)

| Category | Functionality | Example Covered |
| :--- | :--- | :---: |
| **Basic Usage** | Board Display (Columns & Cards) | ✅ |
| | Responsive Layout | ✅ |
| **Interactions** | Card Drag & Drop (Same Column) | ✅ |
| | Card Drag & Drop (Cross Column) | ✅ |
| | Keyboard Card Reorder (Space/Enter grab & drop, arrows move, Escape cancel) | ✅ |
| | Screen Reader Announcements (`aria-live` polite region) | ✅ |
| | Column Reordering | ✅ |
| | Card Click Handling | ✅ |
| | Infinite Scroll (Column Reach End) | ✅ |
| **Templates** | Custom Card Template (`*cardTpt`) | ✅ |
| | Custom Column Header Template (`*columnHeaderTpt`) | ✅ |
| | Custom Column Footer Template (`*columnFooterTpt`) | ✅ |
| | Custom Empty Column Template (`*columnEmptyTpt`) | ✅ |
| | Custom Drop Target Template (`*columnDropTpt`) | ✅ |
| **Configuration** | Disable Column Sorting | ✅ |
| | Accessible Board Name (`boardLabel`) | ✅ |
| | Heading level of the column titles (`headingLevel`, `provideHubBoard()`) | ❌ |
| | Translucent columns and cards, without blur, under the `ng-hub-ui-ds` glass layer | ❌ |

---
*Note: ✅ indicates an active interactive example is available in the documentation. ❌ indicates functionality exists but no example yet.*
