# Google Sheets Collector Setup

## 1. Create the Google Sheet endpoint

1. Create a new Google Sheet for diagnostic submissions.
2. Open `Extensions` -> `Apps Script`.
3. Replace the default script with the contents of [google-apps-script/Code.gs](/Users/mcbenvics/Zillim%20AIO%20Systems/03%20%E2%80%94%20PRODUCTS/Diagnostics/google-apps-script/Code.gs).
4. Save the project.
5. Click `Deploy` -> `New deployment`.
6. Choose `Web app`.
7. Set:
   `Execute as`: `Me`
   `Who has access`: `Anyone`
8. Deploy and copy the web app URL.

## 2. Configure the frontend

1. Copy `.env.example` to `.env`.
2. Set:

```bash
VITE_GOOGLE_SHEETS_WEB_APP_URL=https://script.google.com/macros/s/your-deployment-id/exec
```

3. Restart the Vite dev server if it is already running.

## 3. What gets stored

Each submission writes one row with:

- submission source and page context
- contact info
- business profile answers
- system scores
- overall grade and label
- weak and strong systems
- full raw payload JSON

## 4. Current frontend behavior

- The submit button now posts the payload to your Apps Script web app.
- If the endpoint is missing, the app still shows results but logs a configuration warning in the browser console.
- The request uses `no-cors`, which is the simplest reliable option for Apps Script collection from a static frontend.
