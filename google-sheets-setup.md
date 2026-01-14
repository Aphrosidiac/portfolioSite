# Google Sheets Integration Guide

This guide will help you set up the Google Sheets integration for the contact form on your website.

## Step 1: Prepare Your Google Sheet

1. Open [Google Sheets](https://sheets.google.com) and create a new spreadsheet
2. Name it something like "AP Devotion Contact Form Submissions"
3. In the first row, add these column headers (exactly as shown):

   | A | B | C | D | E | F | G |
   |---|---|---|---|---|---|---|
   | Timestamp | Name | Email | Company | Budget | Service | Message |

4. Keep this spreadsheet open - you'll need it in the next step

## Step 2: Create Google Apps Script

1. In your Google Sheet, click **Extensions** → **Apps Script**
2. Delete any code in the script editor
3. Paste the following code:

```javascript
function doPost(e) {
  try {
    // Get the active spreadsheet
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    
    // Parse the incoming data
    const data = JSON.parse(e.postData.contents);
    
    // Append data to sheet
    sheet.appendRow([
      data.timestamp || new Date().toISOString(),
      data.name || '',
      data.email || '',
      data.company || '',
      data.budget || '',
      data.service || '',
      data.message || ''
    ]);
    
    // Return success response
    return ContentService
      .createTextOutput(JSON.stringify({ result: 'success' }))
      .setMimeType(ContentService.MimeType.JSON);
      
  } catch (error) {
    // Return error response
    return ContentService
      .createTextOutput(JSON.stringify({ result: 'error', error: error.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
```

4. Click the **Save** icon (💾) and name your project "Contact Form Handler"

## Step 3: Deploy as Web App

1. Click **Deploy** → **New deployment**
2. Click the gear icon ⚙️ next to "Select type" and choose **Web app**
3. Configure the deployment:
   - **Description**: Contact Form Submission
   - **Execute as**: Me (your Google account)
   - **Who has access**: Anyone
4. Click **Deploy**
5. **Grant Permissions**:
   - Click **Authorize access**
   - Choose your Google account
   - Click **Advanced** → **Go to Contact Form Handler (unsafe)**
   - Click **Allow**
6. **Copy the Web App URL** - it will look like:
   ```
   https://script.google.com/macros/s/YOUR_SCRIPT_ID/exec
   ```

## Step 4: Update Your Website

1. Open `src/main.js` in your code editor
2. Find this line (around line 74):
   ```javascript
   const GOOGLE_SCRIPT_URL = 'YOUR_GOOGLE_APPS_SCRIPT_URL_HERE'
   ```
3. Replace `'YOUR_GOOGLE_APPS_SCRIPT_URL_HERE'` with your actual Web App URL from Step 3:
   ```javascript
   const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/YOUR_SCRIPT_ID/exec'
   ```
4. Save the file

## Step 5: Test the Integration

1. Run your website locally: `npm run dev`
2. Fill out the contact form and submit it
3. Check your Google Sheet - you should see a new row with the submitted data
4. If it doesn't work, check the browser console for errors

## Column Organization

Your Google Sheet columns should be organized as follows:

| Column | Field | Description |
|--------|-------|-------------|
| A | Timestamp | Auto-generated date/time of submission |
| B | Name | Contact's full name |
| C | Email | Contact's email address |
| D | Company | Company name (optional) |
| E | Budget | Selected budget range |
| F | Service | Service they're interested in |
| G | Message | Their project details/message |

## Tips

- **Notifications**: Set up Google Sheets notifications (Tools → Notification rules) to get emailed when someone submits the form
- **Data Validation**: Add data validation to columns to ensure data quality
- **Formatting**: You can format the Timestamp column to show dates in your preferred format
- **Backup**: Regularly export your submissions as CSV for backup

## Troubleshooting

**Form doesn't submit:**
- Make sure you copied the **exact** Web App URL (should end with `/exec`)
- Check that the Web App is deployed with "Anyone" access
- Look for errors in the browser console (F12)

**Data not appearing in sheet:**
- Verify the column headers match exactly (case-sensitive)
- Check the Apps Script execution logs (View → Logs in script editor)
- Make sure the script has permission to access your spreadsheet

**Need help?**
The form uses `mode: 'no-cors'` which is required for Google Apps Script. This means you won't see detailed error messages in the browser, but the submission will still work if configured correctly.
