# TOOLS.md - Local Notes

Skills define _how_ tools work. This file is for _your_ specifics — the stuff that's unique to your setup.

## What Goes Here

Things like:

- Camera names and locations
- SSH hosts and aliases
- Preferred voices for TTS
- Speaker/room names
- Device nicknames
- Anything environment-specific

## Examples

```markdown
### Cameras

- living-room → Main area, 180° wide angle
- front-door → Entrance, motion-triggered

### SSH

- home-server → 192.168.1.100, user: admin

### TTS

- Preferred voice: "Nova" (warm, slightly British)
- Default speaker: Kitchen HomePod
```

## Why Separate?

Skills are shared. Your setup is yours. Keeping them apart means you can update skills without losing your notes, and share skills without leaking your infrastructure.

---

Add whatever helps you do your job. This is your cheat sheet.

---

## 📝 Notion Page Creator (Shared Skill)

Full instructions at: `/Users/stevewondersen/shared-skills/notion-page-creator.md`

**Quick reference:**
- API key: `~/.config/notion/api_key`
- Shared workspace "Steve & Nic": page ID `2f6efa6e-ecb6-801f-97b5-e8cbbeb265fa`
- Create page: POST to `/v1/pages` with parent page_id
- Append blocks: **PATCH** (not POST) to `/v1/blocks/{id}/children`
- Read the full skill file for block types, examples, and gotchas

