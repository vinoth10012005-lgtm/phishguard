# PhishGuard – Phishing Website Detection Tool

## Current State
New project. No existing application files.

## Requested Changes (Diff)

### Add
- URL input form with "Analyze" button and animated loading state
- Heuristic-based phishing detection engine in Motoko (20+ URL feature checks)
- Structured result type: prediction (Safe/Suspicious/Phishing), confidence score (0-100), triggered feature flags with descriptions
- Scoring system: each feature contributes a weighted risk score; total maps to classification
- Result card UI: prediction badge (color-coded), confidence progress bar, expandable feature flag list
- Error handling for empty/invalid URLs
- Footer disclaimer about heuristic-based detection

### Modify
- N/A (new project)

### Remove
- N/A (new project)

## Implementation Plan

### Backend (Motoko)
- Define types: `FeatureFlag { name: Text; triggered: Bool; description: Text; weight: Nat }`, `AnalysisResult { prediction: Text; confidence: Nat; flags: [FeatureFlag] }`
- Implement `analyzeUrl(url: Text) : async AnalysisResult` public function
- Feature checks (20+):
  1. URL length > 75 chars
  2. Presence of `@` symbol
  3. HTTP (not HTTPS)
  4. IP address in URL (regex-like check)
  5. Suspicious keywords: login, secure, verify, update, bank, account, password, signin, confirm, paypal, ebay, amazon
  6. High special character count (>, <, {, }, |, \\, ^)
  7. Subdomain depth > 3
  8. Hyphen count in domain > 1
  9. Numeric characters in domain
  10. Path depth > 5
  11. Query string length > 100
  12. Suspicious TLD (.tk, .ml, .ga, .cf, .gq, .xyz, .top, .click, .link)
  13. Double slash redirect (//)
  14. Encoded characters (%20, %2F, etc.)
  15. Port number in URL
  16. Long subdomain labels
  17. Multiple subdomains
  18. Prefix/suffix dash in domain
  19. Excessive dots in URL
  20. URL contains hex encoding
  21. Presence of redirect keywords (redirect, redir, url=, link=)
  22. Very short domain (< 4 chars)
- Scoring: sum weighted risk scores; map to Safe (0-30), Suspicious (31-60), Phishing (61+); compute confidence

### Frontend (React + TypeScript)
- `App.tsx`: main layout, state management (url input, loading, result, error)
- `UrlInput.tsx`: controlled input + Analyze button
- `ResultCard.tsx`: prediction badge, confidence bar, feature flag list
- `FeatureFlagItem.tsx`: individual flag row with icon and description
- Backend integration via generated `backend.d.ts` bindings
- Tailwind CSS styling, security-themed design
