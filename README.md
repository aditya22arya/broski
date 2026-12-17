# Mood & Day Pixel Theme (Brave Extension)

A Manifest V3 Brave (and Chromium) New Tab & toolbar extension featuring **261 pixelated animated scenes** — **101 Mood & Day / Environment animations** and **160 Places & Worlds** — with dynamic matching UI colors, live pixel-art tab favicons, Brave Search, bookmarks, and full Spotify integration with in-scene synced lyrics and dancing artist avatars.

---

## Features

### 1. Clean Fullscreen Pixel Canvas
- **Main Area Only by Default**: Opens to a crisp, fullscreen pixel-art canvas (`image-rendering: pixelated`) with no clutter.
- **Pixel Clock & Greeting**: Top-left retro pixel clock rendered in a custom pixel font with a time-of-day greeting (`Good morning` / `Good afternoon` / `Good evening` / `Good night`) and date. Configurable On/Off, `12h` / `24h`, and 4 sizes (`S`, `M`, `L`, `XL`).
- **Dynamic UI & Favicon**: Sidebar, popup, clock, pixel mouse cursor, and the browser tab's 16×16 favicon automatically match the active scene's color palette.

### 2. 261 Animated Scenes
- **Mood & Day Grid (1–49 + Bonus #50)**:
  - **7 Days** (`Sun`–`Sat`, or `Auto Today` to follow the real weekday) × **7 Moods** (`Calm`, `Focused`, `Energetic`, `Cozy`, `Dreamy`, `Melancholic`, `Playful`).
  - **Bonus #50**: *Pixel Zenith Sanctuary*.
- **Environment Gallery (#51–#101)**: 51 additional curated environments (including *Tame Impala Currents* at `#101`).
- **Places & Worlds (160 scenes)**: Separate searchable browser across 6 categories:
  - `Cafes & Food`, `Fairs & Disney`, `Stadiums`, `Cozy Rooms`, `Cities`, and `Worlds`.
- **Animation Speed**: Adjustable slider from `0` (Paused) up to `3x` speed.

### 3. Collapsible Sidebars & Toolbar Popup
- **Right Sidebar** (closed by default — press `S` or click **Sidebar**):
  - **Scenes Tab**:
    - **Brave Search Bar** (`Ask anything, find anything...`) — searches Brave Search or navigates directly to any URL/domain you type.
    - **Suggested Sites** — pulls from Brave's `topSites` and recent bookmarks, plus custom pinned links (`+ Add` to add, `×` to remove).
    - **Mood, Day, Speed, Gallery & Places & Worlds** selectors and shuffle buttons.
  - **Spotify Tab**: Setup, song/playlist search, device picker, volume slider, scene music sync, lyrics styles, and timeline avatar picker.
  - **Settings Tab** (or press `,`):
    - **Display**: Clock toggle/format/size, Auto-rotate (`Off`, `Every new tab`, `Every minute`, `Every hour`, `Every day`), Rotate pool (`All scenes`, `Animations (101)`, `Places & Worlds (160)`), Scene transitions (`None`, `Smooth crossfade`, `Pixel dissolve`, `Mosaic`, `Iris`, `Retro fade`, `Random`), and Pixel resolution (`Chunky` 162p, `Normal` 216p, `Fine` 288p).
    - **Effects**: Interactive **Click effects** (fireworks, ripples, birds, sparkles), **Night lantern cursor**, **Parallax depth**, **Soft glow on lights**, and **Pixel mouse cursor**.
    - **Living World**: Toggle **Open tabs in scene**, add/remove up to 6 **Pixel pets**, and toggle **Seasonal hats**.
    - **Live Sky & Weather**: Sync real-world weather & sunrise/sunset sky lighting via city search or GPS (powered by Open-Meteo, no API key required).
- **Left Bookmarks Sidebar** (closed by default — press `B` or click the left-edge `›` bar): Quick access to your Brave bookmarks bar.
- **Toolbar Popup**: Click the extension icon in Brave's toolbar to preview the live pixel animation and switch Mood & Day themes, Places & Worlds, or animation speed from any tab. Changes sync live to your New Tab.

### 4. Spotify Integration, In-Scene Lyrics & Timeline Avatars
- **Now Playing Bar (bottom-left)**: Displays pixelated 16×16 album art, track title, artist, timestamp, and `Previous` / `Play-Pause` / `Next` controls.
- **Spotify Search & Device Control**: Search tracks or playlists right from the Spotify tab, pick which device to play on (`Play on`), and adjust playback volume.
- **Scene Music Sync (`Auto music`)**: Automatically matches Spotify playlists to the current scene's vibe (`Calm`, `Focus`, `Energetic`, `Cozy`, `Dreamy`, `Melancholic`, `Playful`, `Rainy`, `Café`, `Party`, `City`) and time of day (`Morning`, `Afternoon`, `Evening`, `Night`).
  - Switch timing options: *When vibe or time changes*, *Only when time of day changes*, or *Only when I ask*.
  - Waits for the current song to finish before switching playlists so tracks aren't cut off mid-song.
  - **Pin current playlist**: Lock your currently playing Spotify playlist/album to the active vibe.
- **In-Scene Synced Lyrics**: Fetches time-synced karaoke lyrics from [LRCLIB](https://lrclib.net) (no extra API key required; automatically transliterates Hindi Devanagari lyrics into Hinglish) and renders them directly inside the pixel scene in 11 styles:
  - `Fits the scene` (auto), `Random each scene`, `Neon sign`, `Chalkboard`, `Scoreboard`, `Plane banner`, `On the water`, `Retro TV`, `Bulb marquee`, `Split-flap board`, `Paper lantern`, `Film subtitles`, and `Hologram`.
- **Interactive Song Trail & 30 Artist Avatars**:
  - Click or drag along the bottom song progress trail to seek to that point in the track.
  - Choose who walks/dances along the trail: **Auto** (automatically matches the playing artist across **30 custom pixel avatars** with signature outfits and dances, falling back to the **Pixel Cat**), **Pixel Cat**, or search and pick any avatar manually with a live animated spotlight preview.

### 5. Living Tab Ecosystem, Multi-Pet Companions & Live Weather Sync
- **Living Tab Ecosystem**: Open Brave tabs in your current window automatically populate the scene as living pixel elements tailored to each world—**sailboats** on water, **paper lanterns** indoors/at night, **fireflies & butterflies** in nature, **hovering drones** in cities, **satellites** in space, **balloons** at fairs/stadiums, and **paper planes** by day. Hover to highlight or click any element to view its favicon, title, and domain, and **Go** (switch to tab) or **×** (close tab) directly.
- **Multi-Pet Interactive Companions**: Add up to **6 pixel pets** from **10 dedicated pets** (`Pixel Cat`, `Shiba Puppy`, `Pixel Bunny`, `Red Fox`, `Panda Cub`, `Duckling`, `Pixel Frog`, `Penguin`, `Baby Dragon`, `Cozy Owl`)—even when Spotify isn't playing.
  - **Autonomous & Social**: Pets roam the walkway, ride tiny wooden boats on water scenes, nap with `Zzz` bubbles at night or by campfires, chase your cursor, race for treats dropped on click, wear **seasonal hats** (Santa/winter beanie, New Year party hat, spring flower crown, summer sun hat, Halloween witch hat), and trigger **pet-to-pet activities** when they meet (**Chat** with hearts, **Happy Hop**, **Play Tag**, and **Cuddle Nap**).
- **Live Real-Time Sky & Weather Sync**: Uses [Open-Meteo](https://open-meteo.com) (free, no API key required) via city search or browser GPS to overlay real-world weather (`rain`, `snow`, `lightning`, `fog`, `stars`) and adjust scene brightness/tints for actual local dawn, golden hour, and night.

---

## Installation (Load in Brave)

1. Open `brave://extensions` in Brave.
2. Enable **Developer mode** (toggle in the top-right corner).
3. Click **Load unpacked**.
4. Select this project folder (`D:\brave-mood-pixel-theme`).
5. Open a New Tab (`Ctrl+T`) to see it live.

---

## How to Use

### Keyboard Shortcuts (New Tab)
| Key | Action |
| --- | --- |
| `S` | Open / close the right Sidebar (Scenes tab) |
| `,` | Open / close the right Sidebar (Settings tab) |
| `B` | Open / close the left Bookmarks sidebar |
| `L` | Shuffle to a random scene |
| `Esc` | Close any open sidebar |
| `Space` | Play / Pause Spotify (when connected) |
| `Shift + ←` / `Shift + →` | Previous / Next Spotify track (when connected) |

### Mouse Interactions
- **Move cursor**: Drives subtle parallax depth across scene layers, illuminates night scenes with a pixel lantern, highlights living tab entities, and attracts nearby pixel pets.
- **Click the canvas**: Triggers scene-specific click effects (sparkles, ripples, fireworks, etc.) and drops pixel treats for your pets when clicking the lower half.
- **Click a tab entity** (lantern, boat, firefly, drone, etc.): Opens a quick card to jump to or close that Brave tab.
- **Click or drag the bottom song trail** (while Spotify is playing): Scrubs and seeks to that position in the current song.

---

## How to Connect Spotify

> **Requirements:**
> - The extension must be loaded as an unpacked extension in Brave (`brave://extensions`) so `chrome.identity` can handle OAuth.
> - **Spotify Premium** is required by Spotify's Web API for playback controls (play, pause, skip, volume, device switching, and scene auto-play).
> - Authentication uses **Authorization Code + PKCE** — no Client Secret is needed.

### Step-by-Step Setup
1. Open a New Tab (`Ctrl+T`), press `S` (or click **Sidebar**), and go to the **Spotify** tab.
2. Under **Music · Spotify**, copy the **Redirect URI** shown in the setup box (click **Copy**). It looks like `https://<extension-id>.chromiumapp.org/`.
3. Open the [Spotify Developer Dashboard](https://developer.spotify.com/dashboard) and sign in with your Spotify account.
4. Click **Create app**:
   - Enter any **App name** and **App description** (e.g., `Mood Pixel New Tab`).
   - Paste the Redirect URI you copied into **Redirect URIs** and click **Add**.
   - Under **Which API/SDKs are you planning to use?**, check **Web API**.
   - Accept the terms and click **Save**.
5. Open your newly created app's **Settings** and copy its **Client ID**.
6. Back in Brave's New Tab **Spotify** tab, paste the Client ID into the **Spotify Client ID** box and click **Connect**.
7. Approve the permissions prompt in the Spotify sign-in popup.

### Starting Playback (Choosing a Device)
Spotify's Web API controls an active Spotify player rather than playing audio directly inside the extension:
- Open the **Spotify desktop app**, mobile app, or click **Use Web Player instead** if prompted (`No Spotify player open`).
- If using the Web Player in a browser tab, click anywhere on the page or press play once so Brave allows audio playback.
- Use the **Play on** dropdown (and the `↻` refresh button) in the Spotify tab to select or transfer playback to your preferred device.
- Toggle **Auto music** on under **Scene Sync** (or click **Play for this scene**) to start scene-matched playlists automatically.

---

> **Note on Browser Top Toolbar Colors:** Chromium/Brave Manifest V3 extensions dynamically theme the New Tab page, sidebar, tab favicon, and extension popup, while Brave's native top tab bar/address bar chrome can only be recolored via Brave's Appearance settings or a separate static theme package (Chromium does not permit runtime toolbar theme updates from extensions).
