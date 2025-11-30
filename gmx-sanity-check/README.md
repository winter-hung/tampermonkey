# GMX Sanity Check

A simple Tampermonkey userscript that verifies GM_xmlhttpRequest functionality by making a test API request.

## Description

GMX Sanity Check is a diagnostic tool that helps verify if Tampermonkey's GM_xmlhttpRequest API is functioning correctly. It runs on any webpage and makes a test request to a public API endpoint, then logs the results to the console.

## Features

- Runs automatically on any webpage
- Makes a GET request to a public REST API endpoint (api.restful-api.dev)
- Logs success, errors, and timeouts to the browser console
- Compatible with both older (GM_xmlhttpRequest) and newer (GM.xmlHttpRequest) Tampermonkey API versions

## Installation

1. Install the [Tampermonkey](https://www.tampermonkey.net/) browser extension
2. Create a new script in Tampermonkey
3. Copy and paste the contents of `gmx-sanity-check.js` into the editor
4. Save the script (Ctrl+S or Command+S)

## Usage

1. Navigate to any webpage after installing the script
2. Open your browser's developer console (F12 or Command+Option+I)
3. Check for one of the following messages:
   - `[GMX OK]` followed by status code and response data - indicates success
   - `[GMX ERROR]` followed by error details - indicates a failure
   - `[GMX TIMEOUT]` - indicates the request timed out

## Requirements

- Tampermonkey browser extension
- Browser with console access for viewing results

## Permissions

The script requires the following permissions:

- `@grant GM_xmlhttpRequest` - To make cross-origin requests
- `@connect httpbin.org` - To allow connection to external domains (Note: the actual API used is restful-api.dev)

## Debugging

If you're not seeing any logs in the console:
1. Verify the script is enabled in Tampermonkey
2. Check if any content security policies (CSP) might be blocking script execution
3. Ensure your browser allows Tampermonkey to run on the current site
4. Check if the API endpoint is accessible from your network