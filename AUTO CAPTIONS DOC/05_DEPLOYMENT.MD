# 📄 05_DEPLOYMENT.md - Build, Test, and Deployment Pipeline for Auto Captions Plugin

**Version:** 2.0  
**Date:** January 07, 2026  
**Owner:** DevOps Lead  
**Status:** Ready for Implementation  
**Dependencies:** Builds on 04_ARCHITECTURE.md (system design), 02_TECH_STACK.md (tools), and 02.5_QUICK_START.md (setup). Informs 07_MONETISATION.md (distribution) and post-launch maintenance.  
**Purpose:** This document outlines the complete process for building, testing, packaging, and deploying the Auto Captions plugin. It ensures repeatable, automated releases for Adobe After Effects (AE) and Premiere Pro (PP) extensions, targeting platforms like Adobe Exchange and aescripts.com. The pipeline emphasizes security (signed packages), cross-platform compatibility (macOS/Windows), and user-friendly installation.

---

## 1. Overview

Deployment for Auto Captions follows a CI/CD (Continuous Integration/Continuous Delivery) model using GitHub Actions for automation. The plugin is packaged as a signed ZXP file (Adobe's extension format), with optional DMG/EXE installers for ease. Releases include free (basic features) and pro (paid unlock) variants under a freemium model.

### Key Principles

- **Automation**: All steps scriptable; no manual intervention for releases.
- **Security**: Code signing with certificates; tamper-proof ZXP.
- **Compatibility**: Test on AE/PP 2024-2026; macOS 14+/Windows 11+.
- **Versioning**: Semantic (e.g., v1.0.0); changelog in Markdown.
- **Artifacts**: ZXP package, installers, docs (user guide, API refs).
- **Timeline**: Builds in <5 min; full release in 15 min via CI.

### Deployment Flow Diagram (Mermaid)

```mermaid
graph TD
    A[Code Commit/Push] -->|Trigger CI| B[GitHub Actions]
    B --> C[Run Tests (Jest, Manual E2E)]
    C -->|Pass| D[Build JS/CSS (esbuild)]
    D --> E[Package ZXP (ZXPSignCmd)]
    E --> F[Create Installers (DMG/EXE)]
    F --> G[Upload Artifacts (GitHub Releases)]
    G --> H[Submit to Channels (Adobe Exchange, aescripts.com)]
    G --> I[Auto-Update Check (In-Plugin)]
    subgraph "CI Pipeline"
        B --> C --> D --> E --> F
    end
    subgraph "Distribution"
        G --> H
        G --> I
    end
```

- **Environments**: Dev (local), Staging (beta testers), Prod (public releases).

---

## 2. Build Process

### 2.1 Prerequisites

- **Tools**: esbuild v0.19 (bundling), ZXPSignCmd 2026 (packaging), NSIS v3.09 (Windows EXE), hdiutil (macOS DMG).
- **Certificates**: Self-signed P12 cert (generated via OpenSSL: `openssl req -x509 -nodes -days 365 -newkey rsa:2048 -keyout private.key -out cert.crt; openssl pkcs12 -export -out cert.p12 -inkey private.key -in cert.crt`).
- **Config**: package.json scripts; .github/workflows for CI.

### 2.2 Build Steps

1. **Asset Optimization**:

   - Minify JS/CSS: `esbuild host/app.js --bundle --minify --outfile=host/bundle.min.js`
   - Compress images: Use TinyPNG API or manual (target <50KB total assets).
   - Transpile: Ensure ES5 compatibility for CEF.

2. **Version Bump**:

   - Use npm version: `npm version patch -m "Release v%s"`
   - Update manifest.xml and CHANGELOG.md.

3. **Packaging ZXP**:

   - Command: `zxpsigncmd -sign . AutoCaptions.zxp cert.p12 password --tsa http://timestamp.digicert.com`
   - Includes: host/, jsx/, server/, manifest.xml.
   - Variants: Free (disable pro features via flag); Pro (full).

4. **Code Signing**:
   - Use Adobe's required timestamp authority (TSA) for validity.
   - Verify: `zxpsigncmd -verify AutoCaptions.zxp`

### 2.3 package.json Scripts

```json
{
  "scripts": {
    "build": "esbuild host/app.js --bundle --minify --outfile=host/bundle.min.js && esbuild server/index.js --bundle --minify --outfile=server/bundle.min.js",
    "optimize": "node scripts/optimize-assets.js", // Custom script for compression
    "package": "zxpsigncmd -sign . dist/AutoCaptions.zxp cert.p12 ${CERT_PASSWORD} --tsa http://timestamp.digicert.com",
    "package:free": "node scripts/set-free-mode.js && npm run package", // Toggle features
    "clean": "rm -rf dist node_modules"
  }
}
```

---

## 3. Installer Creation

### 3.1 macOS DMG Installer

- **Tool**: hdiutil (native) or create-dmg v6.0+.
- **Steps**:
  1. Copy ZXP to temp folder: `cp dist/AutoCaptions.zxp installer/mac/`
  2. Create DMG: `create-dmg --volname "Auto Captions Installer" --app-drop-link 200 120 "AutoCaptions.dmg" installer/mac/`
  3. Add scripts: Include post-install to copy to ~/Library/Application Support/Adobe/CEP/extensions/ and enable debug mode.
- **Auto-Install Script** (AppleScript in DMG):
  ```applescript
  tell application "Finder"
      set extensionsFolder to (path to library folder from user domain) & "Application Support:Adobe:CEP:extensions:" as alias
      duplicate file "AutoCaptions.zxp" of desktop to extensionsFolder
  end tell
  do shell script "defaults write com.adobe.CSXS.12 PlayerDebugMode -string '1'"
  ```

### 3.2 Windows EXE Installer

- **Tool**: NSIS (Nullsoft Scriptable Install System) v3.09.
- **Steps**:

  1. NSIS Script (installer.nsi):

     ```nsis
     !include "MUI2.nsh"
     Name "Auto Captions"
     OutFile "AutoCaptionsInstaller.exe"
     InstallDir "$APPDATA\Adobe\CEP\extensions\AutoCaptions"

     Section "Main"
         SetOutPath $INSTDIR
         File "dist\AutoCaptions.zxp"
         ExecWait 'reg add HKCU\Software\Adobe\CSXS.12 /v PlayerDebugMode /t REG_SZ /d 1 /f'
     SectionEnd
     ```

  2. Compile: `makensis installer.nsi`

- **Uninstaller**: Add NSIS uninstall section to remove folder and registry key.

### 3.3 Cross-Platform Notes

- Test installers on clean VMs (macOS Ventura, Windows 11).
- Size: Target <10MB for DMG/EXE.

---

## 4. CI/CD Pipeline

### 4.1 GitHub Actions Workflow

- **Triggers**: On push to main, pull requests, or tags (e.g., v\*).
- **Jobs**: Lint, test, build, package, release.
- **Full YAML (.github/workflows/deploy.yml)**:

  ```yaml
  name: CI/CD Pipeline

  on:
    push:
      branches: [main]
      tags: [v*]
    pull_request:

  jobs:
    test:
      runs-on: ubuntu-latest
      steps:
        - uses: actions/checkout@v3
        - uses: actions/setup-node@v3
          with: { node-version: 20 }
        - run: npm ci
        - run: npm test # Jest units

    build:
      needs: test
      runs-on: ubuntu-latest
      steps:
        - uses: actions/checkout@v3
        - uses: actions/setup-node@v3
          with: { node-version: 20 }
        - run: npm ci
        - run: npm run build
        - run: npm run package
        - uses: actions/upload-artifact@v3
          with: { name: zxp, path: dist/AutoCaptions.zxp }

    release:
      needs: build
      if: startsWith(github.ref, 'refs/tags/v')
      runs-on: ubuntu-latest
      steps:
        - uses: actions/download-artifact@v3
          with: { name: zxp }
        - name: Create DMG
          run: | # Install create-dmg, build DMG
            npm i -g create-dmg
            create-dmg ...
        - name: Create EXE
          run: | # Install NSIS, compile
            sudo apt install nsis
            makensis installer.nsi
        - uses: softprops/action-gh-release@v1
          with:
            files: |
              AutoCaptions.dmg
              AutoCaptionsInstaller.exe
              dist/AutoCaptions.zxp
            body_path: CHANGELOG.md
  ```

- **Secrets**: Store CERT_PASSWORD in GitHub Secrets.
- **Testing in CI**: Include E2E via scripted AE/PP launches (if headless available; otherwise manual approval gate).

---

## 5. Distribution Channels

### 5.1 GitHub Releases

- **Free Tier**: Host ZXP/DMG/EXE; auto-draft from tags.
- **Changelog**: Auto-generate from commits (conventional-changelog).

### 5.2 aescripts.com

- **Submission**: Upload signed ZXP; provide demo video, screenshots (preset grids, scrubber).
- **Pricing**: $29 one-time; free basic version.
- **Approval**: 1-2 weeks; comply with aescripts guidelines (no malware, clear docs).

### 5.3 Adobe Exchange

- **Submission**: Via partner portal (exchange.adobe.com); requires Adobe ID.
- **Requirements**: Signed ZXP, compatibility matrix, user guide PDF.
- **Monetization**: Link to Gumroad for pro unlocks.

### 5.4 Direct Sales (Gumroad/Lemon Squeezy)

- **Setup**: Product page with ZXP download; license key for pro (stored in localStorage).
- **Integration**: In-plugin purchase prompt (webview to Gumroad).

---

## 6. Update Mechanism

### 6.1 In-Plugin Checker

- **Logic**: On panel load, fetch GitHub API (/releases/latest) via Axios.
- **Code (app.js)**:
  ```javascript
  async function checkUpdate() {
    const res = await axios.get(
      "https://api.github.com/repos/yourorg/auto-captions/releases/latest"
    );
    if (res.data.tag_name > CURRENT_VERSION) {
      alert("Update available! Download from link.");
      // Show changelog
    }
  }
  ```
- **Auto-Download**: Prompt user; download ZXP and instruct restart.

### 6.2 Changelog Display

- Fetch RELEASE_NOTES.md; render in modal.

---

## 7. Monitoring & Post-Deployment

### 7.1 Error Tracking

- **Tool**: Sentry.io (opt-in; integrate via @sentry/browser).
- **Metrics**: Crash rate (<5%), usage (preset applies).

### 7.2 Usage Analytics

- **Tool**: Mixpanel (anonymous; track events like "transcribe_success").
- **Integration**: In app.js: `mixpanel.track('Event', { prop: value });`

### 7.3 Performance Metrics

- Log timings (e.g., transcription duration); report aggregates.

### 7.4 Rollback

- Previous releases on GitHub; user downgrade via manual install.

---

## 8. Risks & Best Practices

- **Risk**: Signing Failures – Mitigation: CI tests cert validity.
- **Risk**: Platform Diffs – Mitigation: Dual workflows for macOS/Windows.
- **Best Practices**: Semantic releases; beta channel for testers (via Discord/Reddit).

This deployment strategy ensures reliable releases, achieving PRD metrics (e.g., 10,000 downloads). Proceed to monetization docs. 🚀
