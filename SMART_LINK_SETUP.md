# Smart Link Setup Guide

## What are Smart Links?

Smart Links (like TikTok/Facebook) are web URLs that:
- ✅ Automatically open your app if installed
- ✅ Redirect to App Store/Play Store if app is not installed
- ✅ Work seamlessly across all platforms

## Setup Instructions

### Step 1: Host the Redirect HTML Page

1. Upload the `smart-link-redirect.html` file to your web server
2. Rename it to handle dynamic routes (see Step 2)
3. Make sure your domain is accessible (e.g., `https://trustapp.com`)

### Step 2: Configure Your Web Server

#### Option A: Using a Simple Web Server (Recommended for Testing)

If using a service like Netlify, Vercel, or GitHub Pages:

1. Create a folder structure:
   ```
   /post
     /[id]
       index.html (copy smart-link-redirect.html here)
   ```

2. Update the HTML file to extract post ID from the URL path

#### Option B: Using a Backend Server (Recommended for Production)

Create a route handler that:
- Receives: `GET /post/:id`
- Returns: The HTML redirect page with the post ID

Example (Node.js/Express):
```javascript
app.get('/post/:id', (req, res) => {
  const postId = req.params.id;
  // Serve HTML with postId injected
  res.sendFile(path.join(__dirname, 'smart-link-redirect.html'));
});
```

### Step 3: Update Your App Configuration

1. **Update `src/utils/DeepLinking.ts`**:
   - Replace `SMART_LINK_DOMAIN` with your actual domain
   - Replace `APP_STORE_URL` with your iOS App Store URL
   - Replace `PLAY_STORE_URL` with your Android Play Store URL

2. **Update Native Configuration**:

   **Android** (`android/app/src/main/AndroidManifest.xml`):
   - Already configured for universal links
   - Make sure your domain matches

   **iOS** (`ios/trust/Info.plist`):
   - Add Associated Domains (see below)

### Step 4: iOS Associated Domains (For Universal Links)

Add to `ios/trust/Info.plist`:
```xml
<key>com.apple.developer.associated-domains</key>
<array>
    <string>applinks:trustapp.com</string>
</array>
```

Also add in Xcode:
1. Open project in Xcode
2. Select your app target
3. Go to "Signing & Capabilities"
4. Add "Associated Domains"
5. Add: `applinks:trustapp.com`

### Step 5: Create Apple App Site Association File

Create a file at: `https://trustapp.com/.well-known/apple-app-site-association`

Content:
```json
{
  "applinks": {
    "apps": [],
    "details": [
      {
        "appID": "TEAM_ID.com.trustapp",
        "paths": ["/post/*"]
      }
    ]
  }
}
```

Replace `TEAM_ID` with your Apple Developer Team ID.

### Step 6: Create Android Asset Links File

Create a file at: `https://trustapp.com/.well-known/assetlinks.json`

Content:
```json
[{
  "relation": ["delegate_permission/common.handle_all_urls"],
  "target": {
    "namespace": "android_app",
    "package_name": "com.trustapp",
    "sha256_cert_fingerprints": ["YOUR_APP_SHA256_FINGERPRINT"]
  }
}]
```

Get your SHA256 fingerprint:
```bash
keytool -list -v -keystore android/app/debug.keystore -alias androiddebugkey -storepass android -keypass android
```

## Testing

1. **Test Deep Link** (app installed):
   - Share a post
   - Click the link
   - Should open app directly

2. **Test App Store Redirect** (app not installed):
   - Uninstall app
   - Click shared link
   - Should redirect to app store

3. **Test Universal Links**:
   - Open link in Safari (iOS) or Chrome (Android)
   - Should open app directly if installed

## Quick Start (Without Web Server)

If you don't have a web server yet, you can use a free service:

1. **Netlify Drop**: Drag and drop the HTML file
2. **Vercel**: Deploy the HTML file
3. **GitHub Pages**: Host for free

Then update `SMART_LINK_DOMAIN` in your app to point to that URL.

## Notes

- The HTML file uses JavaScript to detect if the app opened
- If the page becomes visible again, it means the app didn't open
- After 2 seconds, it automatically redirects to app store
- Universal links work better than custom schemes for sharing

