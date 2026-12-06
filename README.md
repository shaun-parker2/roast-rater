# Roast Rater

A mobile-friendly, installable static app for rating roast dinners. It is designed for GitHub Pages and needs no server or shared database.

## Ratings and storage

- Each roast has six category scores: Meat, Tatties, Veg, Gravy, Service, and Vibes.
- New scores use half-point steps from 0 to 5. Each roast shows the average category score out of 5 and the sum out of 30.
- The four supplied visits are included in the public app. Em and Daz's category scores are averaged into one joint score; their notes remain attributed to each of them.
- New entries are stored in the browser's local storage on the device that entered them. They are not uploaded or visible to other visitors.
- Use **Download local backup** to save those device-only entries. Clearing browser data can erase them.

## Publish with GitHub Pages

1. Put the contents of this folder in a public GitHub repository.
2. In the repository, open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/(root)`, then save.
4. GitHub Pages will provide the public site URL. Open it on Daz's phone and use the browser's **Add to Home Screen** or **Install app** option.

Updates to the public historical list require changing the app's source and publishing that change. New entries entered on a phone remain local to that browser.
