# Sankalpa — Sacred Hindu Poojas, Vedic History & Home Booking

A curated web application showcasing traditional Hindu poojas, their Vedic and Puranic historical origins, step-by-step home ritual sequences (*Vidhi*), *Samagri* checklists, and an interactive 3-step booking flow to schedule a Pandit to perform the pooja at home.

## Features
- **Pooja Showcase & Filtering:** Filter by Deity (`Ganesha`, `Vishnu`, `Shiva`, `Devi`, `Vastu`, `Navagraha`), Occasion, or live search across scriptural texts and traditions.
- **Historical Lineage & Ritual Details:** Every pooja includes its origin era, historical evolution, primary Vedic/Puranic citations, cultural highlights, 5-step home *Vidhi*, auspicious Muhurat guidance, and a copyable *Samagri* checklist.
- **Home Pooja Booking Flow:** 3-step booking workflow supporting 5 regional Vedic traditions, Samagri options, Muhurat windows, *Sankalpam* details, and persistent **My Bookings** tracking (`localStorage`).

## Local Preview (Windows PowerShell)
```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File .\serve.ps1 -Port 8080
```
Then open `http://localhost:8080/`.
