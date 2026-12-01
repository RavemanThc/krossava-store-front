# AI-agent discovery

Search (desktop/mobile), order and optional chat forms use the WebMCP declarative API: `toolname`, `tooldescription`, named fields, native constraints and `toolparamdescription`. The browser derives and registers the input schemas; a separate JavaScript registration would duplicate these tools. The chat remains disabled in the layout until enabled separately. No form uses `toolautosubmit`; checkout still requires the customer's submit action.

Public discovery:
- `/llms.txt`: Markdown overview and canonical links; does not grant training permission or replace robots.txt.
- `/.well-known/ard.json`: current ARD manifest.
- `/.well-known/ai-catalog.json` and `/ai-catalog.json`: compatibility aliases, kept identical by tests.
- `rel="ard"` and `rel="ai-catalog"` links in the document head.

WebMCP is experimental. In supported Chrome versions, activate the WebMCP testing flag for local verification, or enroll the production origin in the Chrome origin trial and set `WEBMCP_ORIGIN_TRIAL_TOKEN` on the frontend hosting service before rebuilding. The optional token is emitted as an `origin-trial` meta tag. No token has been provisioned by this change. Browsers without WebMCP continue using ordinary forms.

Validation: `npm test`, `npx tsc --noEmit`, `npm run lint`, `npm run build`. In supported Chrome, inspect registered tools in DevTools and rerun Lighthouse's Agentic Browsing checks on the home page and a populated cart. Do not submit a real test order. A successful build or static schema check alone does not prove a Lighthouse pass.

References:
- https://developer.chrome.com/docs/ai/webmcp/declarative-api
- https://developer.chrome.com/docs/lighthouse/agentic-browsing/scoring
- https://llmstxt.org/
- https://agenticresourcediscovery.org/spec/
- https://github.com/ards-project/ard-spec/blob/main/spec/schemas/ard-entry.schema.json
