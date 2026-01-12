# Auto Captions Plugin - Setup Guide & Dev Environment

This guide details how to set up the development environment for the Auto Captions plugin, ensuring a clean installation and proper configuration.

## 1. Clean Installation (Remove Old Trace)

To prevent conflicts with legacy versions, we have created an automated cleanup tool.

1.  Navigate to the project root: `c:\Users\hp\AE PLUGIN\auto-captions-plugin`
2.  Run the **Clean Install Script**:
    ```powershell
    .\clean_install.bat
    ```
    _This script performs the following:_
    - Deletes legacy extensions from `%APPDATA%\Adobe\CEP\extensions` (`com.yourcompany.autocaptions`, etc.).
    - Deletes legacy extensions from `Common Files` (`AutoCaptions_DISABLED`).
    - Creates a fresh **Junction (Symlink)** from your current workspace to the Adobe extensions folder.
    - Configures the Windows Registry for **CEP Debug Mode** (required for unsigned extensions).

## 2. Dev Environment Setup

### Prerequisites

- **Node.js**: Validated (v24.10.0 installed).
- **Adobe After Effects**: Restart AE after running the clean install script.

### Start the Backend

The plugin requires a local Node.js server for audio processing and transcription.

1.  Open the project folder.
2.  Double-click `start_server.bat` (or run `npm run start:backend` in terminal).
3.  Keep this window open while using the plugin.

## 3. Configuration

### API Key

1.  Open After Effects.
2.  Go to **Window > Extensions > Auto Captions**.
3.  Click the **Gear Icon** (Settings) in the top-right corner.
4.  Enter your **Groq API Key** (starts with `gsk_...`).
5.  Click **Save & Close**.

## 4. Verification Checklist

- [ ] **UI Check**: The panel should look modern (Dark/Blue theme), NOT "Enter Team Access Code".
- [ ] **Import Check**: Clicking "Import" on the Preset Library tab should open a preview modal.
- [ ] **Generate Check**: Selecting a layer and clicking "Generate" should show status updates ("Extracting...", "Transcribing...").

## Troubleshooting

- **Plugin not showing up?**
  - Ensure you ran `clean_install.bat` as Administrator if it failed to create links.
  - Verify `com.autocaptions.v2` exists in `%APPDATA%\Adobe\CEP\extensions`.
- **"Connection Refused"?**
  - Ensure the backend server (`start_server.bat`) is running.
