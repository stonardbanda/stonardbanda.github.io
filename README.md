# Stonard Banda — Interactive Portfolio

A premium dark-and-gold responsive portfolio starter using HTML, CSS and vanilla JavaScript.

## Interactions included
- Animated typewriter role headline
- Scroll reveal transitions
- Animated skill meters and count-up stats
- Project category filters
- Reading progress indicator
- Active navigation highlighting
- Responsive mobile menu
- Hover lift effects, floating elements and subtle cursor glow
- Back-to-top control
- Reduced-motion accessibility support

## Preview
Open `index.html` in a browser. Internet access is required for the Google Fonts import.

## Publish on GitHub Pages
1. Download and extract this ZIP.
2. Open the `stonardbanda.github.io` repository on GitHub.
3. Back up the old files first.
4. Upload `index.html`, `styles.css`, and `script.js` to the repository root.
5. Commit the changes to the branch configured for GitHub Pages.
6. Wait for deployment, then open `https://stonardbanda.github.io`.

## Personalise before publishing
- Replace the initials portrait with your own photo.
- Review the biography, education and project descriptions and keep them accurate as your experience grows.
- Adjust skill percentages to reflect your actual proficiency.
- Review the contact email before publishing.
- Add real project screenshots and project links.
- Update social media URLs.

## Add a profile photo
Put a photo named `profile.jpg` in this folder. In `index.html`, replace the `<div class="portrait-frame"> ... </div>` block with:

```html
<div class="portrait-frame">
  <img src="profile.jpg" alt="Portrait of Stonard Banda" style="width:100%;height:100%;object-fit:cover;">
</div>
```

Only publish a photo and contact details you are comfortable making public.


## Interactive welcome and soundtrack
Includes a cinematic female AI assistant image, browser text-to-speech, subtle synthesized electronic ambience, and a floating music player using `football-league-2026.mp3`. Browsers commonly block autoplay with sound until a visitor taps; **ENTER PROFILE** is the reliable way to start the voice and soundtrack. The available female voice depends on the visitor's device/browser. Confirm you have permission to publish and stream the soundtrack publicly.


## Automatic welcome video
The site now includes `welcome-video.mp4`. It attempts to autoplay when the page opens. Browsers generally require autoplay video to be muted, so visitors can tap **ENABLE SOUND** to hear the welcome narration. When the clip ends, the profile soundtrack attempts to start; if the browser blocks it, visitors can use the floating play button. Keep all files together in the GitHub Pages repository root.
