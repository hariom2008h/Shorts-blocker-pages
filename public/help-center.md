# Help Center

**Documentation & Support** · Updated for Android 13, 14 & 15

Complete setup instructions for enabling Android Accessibility permissions, keeping background interception reliable across device manufacturers, and managing Stealth Mode or password recovery.

---

## 1. Accessibility Service Setup

Required on first install so Shorts Blocker can detect and intercept short-form video feeds.

1. **Open Accessibility Settings from Shorts Blocker**
   Open Shorts Blocker and follow the prompt to open your device's Accessibility Settings, then locate **Shorts Blocker** under *Installed Apps* or *Downloaded Services*.

2. **Acknowledge the "Restricted Setting" Dialog (Android 13+)**
   On Android 13, 14, and 15, tapping a sideloaded Accessibility service shows a security notice (*"Restricted setting"*). Tap **OK** to dismiss the dialog—this unlocks the permission option inside App Info.

3. **Allow Restricted Settings in App Info**
   Open **Android Settings → Apps → Shorts Blocker**. Tap the three-dot menu (**⋮**) in the top-right corner, select **Allow restricted settings**, and authenticate with your device PIN or fingerprint.

4. **Enable Shorts Blocker Service**
   Return to **Settings → Accessibility → Installed apps → Shorts Blocker** and toggle ON **Use Shorts Blocker**. Interception for YouTube Shorts, Instagram Reels, and Snapchat Spotlight is now active.

---

## 2. Battery Optimization & Background Reliability

If interception stops after a few hours, your device manufacturer's battery manager is suspending the Accessibility service. Follow the steps for your phone brand below:

### Pixel & Stock Android (Motorola, Nothing OS, Asus, Nokia)
- **Unrestricted Battery:** Open **Settings → Apps → See all apps → Shorts Blocker → App battery usage**, and select **Unrestricted**.
- **Adaptive Battery:** Go to **Settings → Battery → Adaptive Preferences** and ensure Shorts Blocker is not restricted during extended idle sessions.

### Xiaomi / Redmi / POCO (MIUI & HyperOS)
- **Enable Autostart:** Open **Settings → Apps → Manage apps → Shorts Blocker**, and enable **Autostart** (or *Background Autostart* in HyperOS).
- **Disable Battery Saver:** On the Shorts Blocker App Info screen, tap **Battery saver** and select **No restrictions**.
- **Lock in Recents:** Open Recent Apps, long-press the Shorts Blocker card, and tap the **Lock** icon.

### Samsung Galaxy (One UI 5, 6 & 7)
- **Unrestricted Battery:** Navigate to **Settings → Apps → Shorts Blocker → Battery**, and select **Unrestricted**.
- **Never Auto-Sleeping Apps:** Open **Settings → Battery and device care → Battery → Background usage limits → Never auto sleeping apps** and add **Shorts Blocker**.

### Vivo / Oppo / Realme / OnePlus (ColorOS, OxygenOS & FuntouchOS)
- **Allow Background Activity:** Go to **Settings → Apps → App Management → Shorts Blocker → Battery usage**, and enable both **Allow background activity** and **Allow auto-launch**.
- **Disable Optimization:** Open **Settings → Battery → More settings → Optimize battery use**, select **Shorts Blocker**, and choose **Don't optimize**.

---

## 3. Stealth Mode & Password Recovery

### Opening Shorts Blocker While Stealth Mode is Active
When Stealth Mode is enabled, Shorts Blocker hides its icon from your home screen and app drawer so it feels like a built-in system feature. To open its settings:

1. Open your device's main **Android Settings** app.
2. Go to **Accessibility → Installed apps** (or *Downloaded Services*).
3. Select **Shorts Blocker** and tap **Settings** to open the app interface.

### Resetting a Forgotten Master Password
Shorts Blocker stores your password strictly offline on your device and never syncs it to any server. If you forget your password:

1. Open **Android Settings → Apps → See all apps → Shorts Blocker**.
2. Tap **Storage & cache** and select **Clear storage** (*Clear data*).
3. Re-open Shorts Blocker to set a new password and verify your Accessibility permission.

---

## 4. Bug Reports & Technical Assistance

Still need help or want to report a device compatibility issue? Open an issue on our [GitHub Repository Issues](https://github.com/hariom2008h/Block-scroll/issues) page.
