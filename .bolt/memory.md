# Project memory

## Product intent & audience

- Personal resume & certificate showcase site for **Yashwin Kaushal**, entry-level electrical engineering diploma holder.
- Audience: recruiters/employers in electrical engineering; presents training, projects, skills, education, certificates, and contact info.
- Built from a provided design reference, fully populated with the owner's real resume data.
- Resume download button points to `/resumes/Yashwin_Kaushal.pdf` (PDF to be added to site files).

## Brand personality & voice

- Personal, playful yet professional; owner's name and profile are the centerpiece.
- Factual resume content: AutoCAD work, 66 kV substation, transformer manufacturing (Amson Transformers, PSPCL training), electrical systems skills.
- Also highlights upskilling in AI/prompt engineering alongside core electrical/CAD expertise.

## Visual design & UX direction

- **Neon purple glow** accent system; glows applied across sections/cards.
- Site-wide typography: **Helvetica with Arial fallback** (user switched away from the earlier "Jellybean" playful font; external font import removed).
- Sections: profile/summary, experience, AutoCAD projects, skills, certificates, education, contact (phone, email, Mohali).
- Skills area intentionally limited to **CAD & Drafting** and **Electrical Systems** only.
- Certificates section: five entries with uploaded certificate images shown directly on cards — three AWS prompt engineering certs, one LinkedIn Learning generative AI cert, one AutoCAD 2D/3D cert. Category filters (AI & Prompt Engineering, Generative AI, CAD & Drafting).
- No finance/analytics, GitHub, or LinkedIn content — deliberately removed.

## Decisions, constraints & rationale

- Replaced all placeholder/previous-owner content with real resume data; contact details verbatim.
- Removed the entire **Tools & Languages** section (card, icon, skills) per user request.
- Certificate cards combine image preview + metadata for recruiter readability.

## Open questions & assumptions

- Resume PDF (`/resumes/Yashwin_Kaushal.pdf`) still needs to be added to project files.
- Whether user wants GitHub/LinkedIn links added later is unresolved (currently omitted).
- Confirm uploaded certificate images are stored durably in project assets rather than temp uploads.