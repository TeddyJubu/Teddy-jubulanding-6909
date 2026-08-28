# Tiblings Studio landing page on the Atmos theme

Target: replace the page inside /home/user/atmos-clone (port 4200).
Source structure: today's Fiverr-focused landing page (hero, problem list, 5 services,
outcomes, 4-step process, proof, best-fit, FAQ, closing CTA, footer).
Copy: rewritten in Atmos voice (short, technical, data-flavored).
Accent: swapped Atmos blue for violet/magenta (#7c4dff core, #c4a6ff soft, #ff9ae6 highlight).
CTA link everywhere: https://www.fiverr.com/sellers/teddy_bb/

## Done
- styles.css accent swap (glows + wordmark gradient)
- deleted unused atmos sections (unified/team/alerts/capabilities/signals/how-it-works/assistant/dashboard-card)
- content.tsx (all copy + FIVERR_URL), nav, hero, statement, problem, agent-flow,
  services, outcomes, process, proof, fit, faq, cta, footer
- pages/index.tsx wired

## Next
- update design.md for the new brand/accent
- bun run build, restart dev on 4200, screenshot check, deliver
