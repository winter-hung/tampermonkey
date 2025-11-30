# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Repository Overview

This repository contains Tampermonkey userscripts, specifically the GMX Sanity Check diagnostic tool that verifies Tampermonkey's `GM_xmlhttpRequest` functionality is working correctly.

## Project Structure

- `gmx-sanity-check/`: Main project directory
  - `gmx-sanity-check.js`: The Tampermonkey userscript that tests cross-origin requests
  - `README.md`: Documentation for the project

## Development

### No Build System

This is a simple userscript project with no build system, package manager, or dependencies. Scripts are meant to be directly installed into the Tampermonkey browser extension.

### Testing

Testing is manual:
1. Install the script in Tampermonkey
2. Navigate to any webpage
3. Open browser console (F12)
4. Check for log messages:
   - `[GMX OK]` - Success with status code and response
   - `[GMX ERROR]` - Request failure
   - `[GMX TIMEOUT]` - Request timeout

## Userscript Architecture

### Userscript Metadata

Tampermonkey userscripts use a special metadata block at the beginning of the file:

```javascript
// ==UserScript==
// @name         Script Name
// @match        *://*/*
// @grant        GM_xmlhttpRequest
// @connect      domain.com
// ==/UserScript==
```

- `@name`: The name displayed in Tampermonkey
- `@match`: URL patterns where the script runs
- `@grant`: Required Tampermonkey API permissions
- `@connect`: Domains the script is allowed to connect to

### Cross-Origin Requests

Tampermonkey provides `GM_xmlhttpRequest` (older) or `GM.xmlHttpRequest` (newer) APIs to make cross-origin requests that bypass same-origin policy restrictions. The GMX Sanity Check script demonstrates handling both API versions:

```javascript
const req = (typeof GM !== 'undefined' && GM.xmlHttpRequest) ? GM.xmlHttpRequest : GM_xmlhttpRequest;
```

## Common Development Tasks

### Creating a New Userscript

1. Create a JavaScript file with the proper metadata block
2. Implement the desired functionality
3. Test by installing in Tampermonkey

### Debugging

- Use `console.log()`, `console.error()`, or `console.warn()` for debugging
- Test on various websites to ensure compatibility
- Check for proper permission grants in the metadata block