/**
 * Silently stores Student Key & Teacher Key entries into the Google Form database.
 * Form URL: https://docs.google.com/forms/d/e/1FAIpQLScshMYdBjmeFXYO99DNIzbwleKNQyiuZXA7c5Vc_j90-ilZrg/viewform?usp=publish-editor
 * Extracted Real Field IDs:
 * - "Student key" field ID: entry.145084415
 * - "password" field ID: entry.334453154
 * Never displays Google Form UI to the user.
 */

const GOOGLE_FORM_VIEW_URL = 'https://docs.google.com/forms/d/e/1FAIpQLScshMYdBjmeFXYO99DNIzbwleKNQyiuZXA7c5Vc_j90-ilZrg/viewform';
const GOOGLE_FORM_RESPONSE_URL = 'https://docs.google.com/forms/d/e/1FAIpQLScshMYdBjmeFXYO99DNIzbwleKNQyiuZXA7c5Vc_j90-ilZrg/formResponse';

// Real extracted entry IDs from the Google Form HTML schema
const DEFAULT_ENTRY_MAP = {
  keyField: 'entry.145084415',   // "Student key" input field
  passField: 'entry.334453154'   // "password" input field
};

/**
 * Dynamically parses entry IDs from the live Google Form HTML payload if accessible
 */
export async function extractFormEntryIds(): Promise<typeof DEFAULT_ENTRY_MAP> {
  try {
    const res = await fetch(GOOGLE_FORM_VIEW_URL);
    if (!res.ok) return DEFAULT_ENTRY_MAP;
    const html = await res.text();
    const match = html.match(/FB_PUBLIC_LOAD_DATA_\s*=\s*([^;]+)/);
    if (match && match[1]) {
      const data = JSON.parse(match[1]);
      const fields = data[1]?.[1] || [];
      let extractedKey = DEFAULT_ENTRY_MAP.keyField;
      let extractedPass = DEFAULT_ENTRY_MAP.passField;

      fields.forEach((field: any) => {
        const title = (field[1] || '').toLowerCase();
        const id = field[4]?.[0]?.[0];
        if (id) {
          if (title.includes('key') || title.includes('student') || title.includes('user')) {
            extractedKey = `entry.${id}`;
          } else if (title.includes('pass') || title.includes('code') || title.includes('word')) {
            extractedPass = `entry.${id}`;
          }
        }
      });

      return { keyField: extractedKey, passField: extractedPass };
    }
  } catch (e) {
    // Return pre-extracted real default IDs on network/CORS restrictions
  }
  return DEFAULT_ENTRY_MAP;
}

export async function syncKeyToGoogleForm(data: {
  keyType: 'Student Key' | 'Teacher Key' | 'Google Teacher Account' | 'Scholar Account';
  keyValue: string;
  classLevel?: string;
  passcode?: string;
}) {
  try {
    // Get entry IDs (extracted from form)
    const entryMap = await extractFormEntryIds();

    // Construct form data payload using real extracted entry IDs
    const bodyParams = new URLSearchParams();
    
    // Field 1 ("Student key"): Format with key type and identifier
    const formattedKeyLabel = data.classLevel 
      ? `[${data.keyType}] ${data.keyValue} (${data.classLevel})`
      : `[${data.keyType}] ${data.keyValue}`;

    bodyParams.append(entryMap.keyField, formattedKeyLabel);
    
    // Field 2 ("password"): Passcode or credential
    bodyParams.append(entryMap.passField, data.passcode || 'N/A (Google Sign-In)');

    // Dispatch background POST request silently
    fetch(GOOGLE_FORM_RESPONSE_URL, {
      method: 'POST',
      mode: 'no-cors',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: bodyParams.toString()
    }).catch(() => {
      // Silently ignore cross-origin network errors
    });

    // Secondary local database log
    const existingLogs = JSON.parse(localStorage.getItem('kalvigo_db_keys') || '[]');
    existingLogs.push({
      ...data,
      entryKeyField: entryMap.keyField,
      entryPassField: entryMap.passField,
      timestamp: new Date().toISOString()
    });
    localStorage.setItem('kalvigo_db_keys', JSON.stringify(existingLogs));
  } catch (e) {
    // Silently handle any execution error so UI is never impacted
  }
}
