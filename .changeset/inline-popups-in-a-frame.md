---
"@ui-sdk/core": patch
"@ui-sdk/vue": patch
---

Menu, Select, Combobox, Autocomplete, Tooltip, Date Picker and Popover content take `inline`, which keeps the popup where it renders instead of the top layer, so a frame like an app preview holds it. It's placed against its trigger and flips and shifts to stay inside what clips it, and popups inside it, like submenus, stay inline. A Popover's `inline` is now placed this way too, where it used to leave placing to your CSS.
