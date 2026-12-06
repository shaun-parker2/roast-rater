const CATEGORIES = ["Meat", "Tatties", "Veg", "Gravy", "Service", "Vibes"];
const STORAGE_KEY = "roast-rater.local-ratings.v1";

const HISTORICAL_ROASTS = [
  {
    id: "beulah-bistro",
    venue: "The Beulah Bistro",
    location: "Leeds",
    scores: { Meat: 4, Tatties: 2.5, Veg: 3, Gravy: 5, Service: 5, Vibes: 4 },
    notes: {
      Meat: [{ author: "Em", text: "Plenty of it, here for that." }, { author: "Daz", text: "Top beef." }],
      Tatties: [{ author: "Em", text: "Happy about the double potato but the roast taties were disappointing." }, { author: "Daz", text: "Good mash, roasted were decent but a bit weak." }],
      Veg: [{ author: "Em", text: "Plenty of it however me broc was a bit hard." }, { author: "Daz", text: "Solid, but maybe more variety." }],
      Gravy: [{ author: "Em", text: "Liked it so much I added it to my outfit." }, { author: "Daz", text: "Had beef bits in, proper beaut and had individual gravy boats." }],
      Service: [{ author: "Em", text: "Speedy and friendly." }, { author: "Daz", text: "Rapid." }],
      Vibes: [{ author: "Em", text: "I had a dog to watch, plenty of tacky signs to read, quirky statues and key rings that were flown over from Spain." }, { author: "Daz", text: "Quirky, loads of weird shit to look at, everyone was dead sound." }]
    }
  },
  {
    id: "vanilla-bean",
    venue: "Vanilla Bean",
    location: "Huddersfield",
    scores: { Meat: 5, Tatties: 2, Veg: 3.5, Gravy: 3, Service: 2, Vibes: 2.5 },
    notes: {
      Meat: [{ author: "Em", text: "Banging." }, { author: "Daz", text: "Beaut beef again." }],
      Tatties: [{ author: "Em", text: "Mash was good but the roast tatties brought this way down. Disappointing." }, { author: "Daz", text: "Below average roasties." }],
      Veg: [{ author: "Em", text: "Cauliflower cheese was a win, carrots and parsnips were nice, the rest was forgetful." }, { author: "Daz", text: "Decent, and cauliflower cheese as standard." }],
      Gravy: [{ author: "Em", text: "Nice but not a lot of it." }, { author: "Daz", text: "Needed more." }],
      Service: [{ author: "Em", text: "OK but didn’t even ask if we wanted dessert." }, { author: "Daz", text: "Bit shite, just sat us down and fucked off." }],
      Vibes: [{ author: "Em", text: "Club classics and boomers rebuilding friendships after bitching about each other and making terrible dad jokes." }, { author: "Daz", text: "Some weird fuckers in there." }]
    }
  },
  {
    id: "rusty-bull",
    venue: "Rusty Bull",
    location: "Huddersfield",
    scores: { Meat: 5, Tatties: 3.5, Veg: 3.25, Gravy: 4, Service: 2.75, Vibes: 3.5 },
    notes: {
      Meat: [{ author: "Em", text: "BANGING." }, { author: "Daz", text: "Easiest 5 I'll ever give out. Would score 6 if I could." }],
      Tatties: [{ author: "Em", text: "Cracking mash but the roasties weren’t as good as mine." }, { author: "Daz", text: "Mash was great, roasties were mixed. One decent, one bendy." }],
      Veg: [{ author: "Em", text: "Great but could’ve done with more variety and no cauliflower cheese." }, { author: "Daz", text: "Big fan of the buttery greens and long carrots. Lacked broc though." }],
      Gravy: [{ author: "Em", text: "Plenty of it and it was GOOD." }, { author: "Daz", text: "Seemed pretty average, don't think either of us mentioned it once. Did the job, but kinda forgettable I guess." }],
      Service: [{ author: "Em", text: "Better than Vanilla Bean but coke was crap and they gave you ice." }, { author: "Daz", text: "Might even be generous here. Took a while, got blanked when asking for the bill the first time round, could feel them dropping points the longer time passed." }],
      Vibes: [{ author: "Em", text: "3." }, { author: "Daz", text: "Enjoyed the venue, nice festive vibes, shop next door to buy more 6/5 beef." }]
    }
  },
  {
    id: "old-mill",
    venue: "The Old Mill",
    location: "Brighouse",
    scores: { Meat: 4.25, Tatties: 2, Veg: 2.25, Gravy: 3, Service: 2.75, Vibes: 3 },
    notes: {
      Meat: [{ author: "Em", text: "Appreciate the trio but the meat was just okay." }, { author: "Daz", text: "First trio so gets an auto 5. Beef was the highlight, pork and turkey weren't dry, happy days." }],
      Tatties: [{ author: "Em", text: "So average." }, { author: "Daz", text: "Unexciting. Only a single potato option too." }],
      Veg: [{ author: "Em", text: "Cauliflower was extra and crap. Did like the parsnips." }, { author: "Daz", text: "Fucking LEEKS. First parsnip though and the roast carrots were good. Needed way more variety." }],
      Gravy: [{ author: "Em", text: "No where near enough." }, { author: "Daz", text: "Pretty average." }],
      Service: [{ author: "Em", text: "Waiter was very unhappy in his job. We had to ask to order and pay." }, { author: "Daz", text: "Clocked the ice in the coke so fair play. Took fucking ages to get the bill though and the server seemed like he wanted to die." }],
      Vibes: [{ author: "Em", text: "Crap music but nice and cosy." }, { author: "Daz", text: "Nice place, massive, enjoyed the theming. Not much atmosphere though, think the size might have been a hindrance really." }]
    }
  }
];

const UPCOMING_ROAST = { venue: "Weavers Shed", location: "TBD" };
const form = document.querySelector("#rating-form");
const formMessage = document.querySelector("#form-message");
const ratingFields = document.querySelector("#rating-fields");
let localRoasts = [];
let storageError = "";

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[character]);
}

function formatScore(value) {
  return Number(value.toFixed(2)).toString();
}

function totalScore(roast) {
  return CATEGORIES.reduce((total, category) => total + roast.scores[category], 0);
}

function validateLocalRoast(roast) {
  if (!roast || typeof roast !== "object" || typeof roast.id !== "string" ||
      typeof roast.venue !== "string" || typeof roast.location !== "string" ||
      !roast.scores || typeof roast.scores !== "object" ||
      !CATEGORIES.every((category) => Number.isFinite(roast.scores[category]) &&
        roast.scores[category] >= 0 && roast.scores[category] <= 5) ||
      !roast.notes || typeof roast.notes !== "object") {
    throw new TypeError("A saved rating has an unexpected format.");
  }
  return roast;
}

function loadLocalRoasts() {
  let saved;
  try {
    saved = localStorage.getItem(STORAGE_KEY);
  } catch (error) {
    storageError = "This browser blocked local storage. New ratings can’t be saved here.";
    return [];
  }
  if (!saved) return [];
  try {
    const parsed = JSON.parse(saved);
    if (!Array.isArray(parsed)) throw new TypeError("Saved ratings are not a list.");
    return parsed.map(validateLocalRoast);
  } catch (error) {
    storageError = "Saved local ratings couldn’t be read. They haven’t been changed.";
    return [];
  }
}

function notesMarkup(roast) {
  const entries = CATEGORIES.flatMap((category) => {
    const notes = roast.notes?.[category];
    if (!notes || (Array.isArray(notes) && notes.length === 0)) return [];
    const noteList = Array.isArray(notes) ? notes : [{ author: "Joint note", text: notes }];
    return [`<div class="note-group">
      <p class="note-category">${escapeHtml(category)}</p>
      ${noteList.map((note) => `<p class="note-text"><span class="note-author">${escapeHtml(note.author || "Joint note")}:</span> ${escapeHtml(note.text)}</p>`).join("")}
    </div>`];
  });
  if (!entries.length) return "";
  return `<details class="notes"><summary>Read the roast notes</summary>${entries.join("")}</details>`;
}

function roastCard(roast) {
  const total = totalScore(roast);
  const scoreItems = CATEGORIES.map((category) => `<div class="score-item">
    <span>${escapeHtml(category)}</span><strong>${formatScore(roast.scores[category])}</strong>
  </div>`).join("");
  const date = roast.date ? new Date(`${roast.date}T00:00:00`).toLocaleDateString(undefined, { day: "numeric", month: "short", year: "numeric" }) : "";
  return `<article class="roast-card${roast.local ? " local-card" : ""}">
    <div class="roast-card-top">
      <div>
        <h3>${escapeHtml(roast.venue)}${roast.local ? '<span class="local-badge">This device</span>' : ""}</h3>
        <p class="roast-meta">${escapeHtml(roast.location)}${date ? ` · ${escapeHtml(date)}` : ""}</p>
      </div>
      <div class="roast-score">${formatScore(total / CATEGORIES.length)}<small>average / 5</small><span class="score-total">${formatScore(total)} / 30 total</span></div>
    </div>
    <div class="score-list">${scoreItems}</div>
    ${notesMarkup(roast)}
  </article>`;
}

function render() {
  const roasts = [...HISTORICAL_ROASTS, ...localRoasts]
    .sort((a, b) => totalScore(b) - totalScore(a) || a.venue.localeCompare(b.venue));
  document.querySelector("#league-table").innerHTML = roasts.map((roast, index) => `
    <tr>
      <td class="rank-cell">${String(index + 1).padStart(2, "0")}</td>
      <td><span class="venue-name">${escapeHtml(roast.venue)}${roast.local ? '<span class="local-badge">This device</span>' : ""}</span><span class="venue-town">${escapeHtml(roast.location)}</span></td>
      <td class="score-cell">${formatScore(totalScore(roast) / CATEGORIES.length)}<small> / 5</small><small class="score-total">${formatScore(totalScore(roast))} / 30 total</small></td>
    </tr>`).join("");
  document.querySelector("#roast-grid").innerHTML = roasts.map(roastCard).join("");
  document.querySelector("#visit-count").textContent = `${roasts.length} rated ${roasts.length === 1 ? "roast" : "roasts"}`;
  if (storageError) {
    formMessage.textContent = storageError;
    formMessage.classList.add("error");
    form.querySelector('button[type="submit"]').disabled = true;
    form.querySelector('button[type="submit"]').setAttribute("aria-disabled", "true");
  }
}

function createRatingInputs() {
  ratingFields.innerHTML = CATEGORIES.map((category) => `<div class="rating-field">
    <label for="score-${category.toLowerCase()}">${escapeHtml(category)}</label>
    <input id="score-${category.toLowerCase()}" name="score-${category.toLowerCase()}" type="number" min="0" max="5" step="0.5" inputmode="decimal" placeholder="0–5" required>
    <textarea name="note-${category.toLowerCase()}" maxlength="500" aria-label="${escapeHtml(category)} note (optional)" placeholder="A note, if you like…"></textarea>
  </div>`).join("");
}

function saveLocalRoast(roast) {
  const updated = [...localRoasts, roast];
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  } catch (error) {
    throw new Error("Couldn’t save this rating in this browser. Check available device storage and try again.");
  }
  localRoasts = updated;
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  formMessage.textContent = "";
  formMessage.classList.remove("error");
  if (!form.reportValidity()) return;

  const data = new FormData(form);
  const scores = {};
  const notes = {};
  for (const category of CATEGORIES) {
    const key = category.toLowerCase();
    const score = Number(data.get(`score-${key}`));
    if (!Number.isFinite(score) || score < 0 || score > 5 || score * 2 % 1 !== 0) {
      formMessage.textContent = `${category} must be between 0 and 5, in half-point steps.`;
      formMessage.classList.add("error");
      return;
    }
    scores[category] = score;
    const note = String(data.get(`note-${key}`) || "").trim();
    if (note) notes[category] = [{ author: "Joint note", text: note }];
  }

  const roast = {
    id: `local-${Date.now()}`,
    venue: String(data.get("venue")).trim(),
    location: String(data.get("location")).trim(),
    date: String(data.get("date") || ""),
    scores,
    notes,
    local: true
  };
  try {
    saveLocalRoast(roast);
  } catch (error) {
    formMessage.textContent = error.message;
    formMessage.classList.add("error");
    return;
  }

  form.reset();
  formMessage.textContent = "Saved on this device. The public site’s shared history is unchanged.";
  render();
  document.querySelector("#league").scrollIntoView({ behavior: "smooth" });
});

document.querySelector("#backup-button").addEventListener("click", () => {
  if (storageError) {
    formMessage.textContent = storageError;
    formMessage.classList.add("error");
    return;
  }
  const backup = new Blob([JSON.stringify(localRoasts, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(backup);
  const link = document.createElement("a");
  link.href = url;
  link.download = "roast-rater-local-backup.json";
  link.click();
  URL.revokeObjectURL(url);
  formMessage.textContent = localRoasts.length
    ? "Backup downloaded. Keep it somewhere safe; it contains your device-only ratings."
    : "There are no device-only ratings to back up yet.";
  formMessage.classList.remove("error");
});

document.querySelector("#upcoming-name").textContent = UPCOMING_ROAST.venue;
document.querySelector("#upcoming-location").textContent = `${UPCOMING_ROAST.location} — awaiting its moment of truth.`;
createRatingInputs();
localRoasts = loadLocalRoasts();
render();
