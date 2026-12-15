# Tickety

Tickety shows coffee order numbers on a screen, so nobody has to shout them.

The barista types the order number on a keypad and presses **Enter**. The number appears on the screen. That's it.

## How it works

- The screen has two equal columns, a left one (default title **Coffee**) and a right one (default title **Broodjies**).
- Start the number with the left column prefix (default **0**) or the right column prefix (default **1**), then the order number, and press **Enter**. For order 1234, type `01234` for the left column or `11234` for the right column. The same order number can be in both columns.
- In each column the first number is shown big at the top, with a countdown. The others wait below it in a list, in the order they were typed, with no countdown.
- When the big number's countdown ends, it leaves the screen and the next one in that column moves up and starts its own countdown.
- Type the big number again (with its prefix) to restart its countdown. Typing a number that is already waiting in that column does nothing.
- To remove an order early, type the remove prefix (default **3**) followed by the order number, and press **Enter**. It is taken off both columns, whether it is the big number or waiting. If it was the big number, the next one moves up. For order 1234, type `31234`.
- Only as many numbers as fit on screen are shown. The rest are counted under the column as **+N waiting**.

---

## Install on a Raspberry Pi

You need a Raspberry Pi 3, 4 or 5 running the **64-bit** Raspberry Pi OS (with the desktop).

> **Check it's 64-bit:** open **Terminal** and type `uname -m`. If it says `aarch64`, you're good.

### 0. Quick Install

```
wget -O /tmp/tickety.deb https://github.com/hercobezuidenhout/tickety/releases/download/v0.8.0/Tickety-0.8.0-linux-arm64.deb && sudo apt install -y /tmp/tickety.deb
```

### 1. Download

1. On the Pi, open the web browser and go to
   **https://github.com/hercobezuidenhout/tickety/releases/latest**
2. Under **Assets**, click the file that ends in **`linux-arm64.deb`**. It looks like `Tickety-0.2.0-linux-arm64.deb`.
3. Wait for it to finish. It is saved in the **Downloads** folder.

### 2. Install

Open **Terminal** and paste this, then press **Enter**:

```
sudo apt install ./Downloads/Tickety-*-linux-arm64.deb
```

It asks for your password and installs everything it needs. This can take a minute or two.

### 3. Open it

Open the menu and look for **Tickety** (usually under **Accessories**). Or type this in Terminal:

```
tickety
```

It opens full screen. Plug in the keypad and try a number.

To close it, press **Alt + F4**.

---

## Install on a Linux laptop or PC (Intel / AMD)

This is for a normal Linux computer, such as Linux Mint or Ubuntu.

> **Which file do I need?** Open **Terminal** and type `uname -m`.
> - `x86_64` means an Intel or AMD computer. Use the file ending in **`linux-amd64.deb`**.
> - `aarch64` means a Raspberry Pi. Use the Raspberry Pi steps above.

1. Go to **https://github.com/hercobezuidenhout/tickety/releases/latest** and click the **`linux-amd64.deb`** file under **Assets**.
2. Open **Terminal** and paste:

```
sudo apt install ./Downloads/Tickety-*-linux-amd64.deb
```

3. Open **Tickety** from the menu, or type `tickety` in Terminal. Press **Alt + F4** to close it.

---

## Make it start by itself (kiosk mode)

This makes Tickety open full screen every time the Pi turns on. Nobody has to click anything.

### 1. Start Tickety automatically

Open **Terminal**, paste all of this at once, and press **Enter**:

```
mkdir -p ~/.config/autostart
cat > ~/.config/autostart/tickety.desktop <<'EOF'
[Desktop Entry]
Type=Application
Name=Tickety
Exec=/opt/Tickety/tickety
EOF
```

### 2. Stop the screen from going to sleep

The Pi turns the screen off after a while by default. To stop that:

1. In Terminal, type `sudo raspi-config` and press **Enter**.
2. Go to **Display Options**, then **Screen Blanking**.
3. Choose **No**.
4. Select **Finish**.

### 3. Restart

```
sudo reboot
```

After it restarts, Tickety should open on its own.

---

## Updating to a new version

1. Delete the old `.deb` file from the **Downloads** folder, so only the new one is left.
2. Do steps 1 and 2 of the install again with the new file for your computer. It replaces the old version.
3. Restart the Pi.

## If something isn't working

| Problem | Try this |
|---|---|
| Numbers don't show when I type | Press **Num Lock** on the keypad. Make sure the keypad is plugged in. |
| I can't close it | Click the gear icon, then **Quit Tickety**. Or press **Alt + F4**. |
| The screen goes black after a while | Do "Stop the screen from going to sleep" above. |
| It doesn't start after a restart | Do the "Start Tickety automatically" step again, then restart. |

---

## For developers

### Settings

Edit `src/config.json`, then build again. The settings are built into the app.

| Setting | What it does |
|---|---|
| `stageSeconds` | How long each number stays on the big tile |
| `theme` | `coffee` (cups and sandwiches) or `christmas` (trees, candy canes and presents, with blinking lights on top) |
| `backgroundMode` | For the `christmas` theme: `color` (full colour background) or `grayscale` (grey background pictures, lights keep their colour) |
| `leftPrefix` | The digits that start an order in the left column (default `0`) |
| `rightPrefix` | The digits that start an order in the right column (default `1`). |
| `removePrefix` | The digits typed in front of an order to remove it (default `3`). None of the three prefixes can start with another. |
| `ticketSize` | `small`, `medium` or `large` (default `medium`) |
| `ticketColumns` | How many tickets sit side by side inside each column, 1 to 4 (default 1) |
| `leftLabel` | The title above the left column (default `Coffee`) |
| `rightLabel` | The title above the right column (default `Broodjies`) |
| `showTimer` | Show the countdown (`true` or `false`) |
| `showInput` | Show the box where the typed number appears. The keypad still works if it's hidden. |
| `colors` | `background`, `text`, `accent`, `accentText`, `border` written as `#` and six digits or letters, like `#34d399`. The settings screen has a colour picker and warns when text is hard to read against its background. |

### Run it on your computer

```
npm install
npm run dev        # opens in the browser
npm run desktop    # builds, then opens it as a desktop app
```

### Make a new release

1. Push your changes to GitHub.
2. Go to **Actions → Release → Run workflow**.

Each run adds one to the minor version (`0.1.0`, `0.2.0`, `0.3.0`, ...), builds the Raspberry Pi and Linux PC apps, and publishes them as a GitHub Release. The version in `package.json` is updated to match.

The release workflow builds for the Raspberry Pi (64-bit ARM) and Linux PCs (Intel / AMD).
