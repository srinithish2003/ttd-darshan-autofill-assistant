# 🕉️ TTD Darshan Auto-Fill Pro

A Chrome Extension that accelerates the ₹300 Special Entry Darshan (SED) booking process on the TTD website by automatically filling pilgrim details and navigating through the booking flow.

> Designed to reduce manual typing time and minimize errors during high-traffic booking windows.

---

##  Features

- 👥 Supports up to 6 pilgrims
- 💾 Persistent storage of pilgrim information
- ⚡ One-click auto-fill of:
  - Name
  - Age
  - Gender
  - Photo ID type
  - Photo ID number
- ✅ Automatic Continue button click
- 💳 Automatic Pay Now button click
- 📋 Collapsible pilgrim cards for easy management
- 🔄 Works with dynamically rendered Angular pages
- 🎨 Clean and intuitive UI
- 🛡️ Reduces manual errors and saves time

---

## 📂 Project Structure

```text
TTD-Darshan-AutoFill-Pro/
│
├── manifest.json
├── popup.html
├── popup.js
├── popup.css
├── content.js
├── background.js
│
├── icon16.png
├── icon48.png
└── icon128.png
```

---

## 🚀 Installation

### 1. Clone the Repository

```bash
git clone https://github.com/yourusername/TTD-Darshan-AutoFill-Pro.git
```

---

### 2. Open Chrome Extensions

Go to:

```text
chrome://extensions
```

Enable:

- Developer Mode

Click:

```text
Load unpacked
```

and select the project folder.

---

## 📝 Usage

### Step 1
Open the extension and save pilgrim details.

### Step 2
Visit:

https://ttdevasthanams.ap.gov.in

### Step 3
Login and select:

- Darshan Date
- Slot Timing
- Number of Pilgrims

### Step 4
Proceed to the pilgrim details page.

### Step 5
Click:

```text
⚡ Start Auto-Fill
```

The extension will:

1. Fill pilgrim details
2. Click Continue
3. Wait for the review page
4. Click Pay Now

---

## 🖼️ Screenshots

### Popup Interface

(Add screenshots here)

### Auto-Fill in Action

(Add screenshots here)

---

## ⚙️ Technologies Used

- JavaScript
- HTML5
- CSS3
- Chrome Extension Manifest V3
- Chrome Storage API
- Chrome Tabs API
- MutationObserver
- DOM Automation

---

## Supported Booking Types

- ₹300 Special Entry Darshan (SED)
- Sri PAD Darshan (subject to page structure compatibility)

---

## Disclaimer

This project is intended solely for personal productivity and form automation purposes.

It does not bypass authentication, CAPTCHA mechanisms, queues, or payment authorization systems. Users are responsible for complying with the terms and policies of the TTD website.

---

## Future Enhancements

- Session monitoring
- Smart retry mechanism
- Dynamic page-state detection
- Enhanced selector resilience
- Better status reporting
- Multi-profile support
- Backup and restore pilgrim data

---

## License

This project is licensed under the MIT License.

---

## Author

Sri Nithish R
GitHub: https://github.com/srinithish2003

---