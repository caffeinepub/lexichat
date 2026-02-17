# Specification

## Summary
**Goal:** Align LexiChat AI’s UI text, safety filtering, Wikipedia summary behavior, and privacy auto-delete messaging with the specified variation.

**Planned changes:**
- Set the header/app bar title to exactly “LexiChat AI” while preserving the current WhatsApp-inspired styling and keeping the static mock ad banner in the top-right.
- Change the chat input placeholder to exactly “Type any question...”.
- Update the safety filter to block case-insensitive matches of: “18+”, “nude”, “violence”, “hate”, “kill”, “suicide”, “drugs”; on block, clear the input and show a toast/snackbar saying exactly “Safety Alert: Question deleted automatically.”
- Update Wikipedia response generation to call `https://en.wikipedia.org/api/rest_v1/page/summary/{ENCODED_QUERY}` and apply the specified fallbacks for: empty/missing extract, non-200 responses (including “hello/hi” special-case), and network/exception failures.
- When the 2-minute privacy auto-delete triggers after an AI response is added, wipe locally stored chat messages and show a toast/snackbar saying exactly “Privacy: Chat history wiped from storage.”

**User-visible outcome:** The app shows the updated title and placeholder text, blocks unsafe queries with a clear alert and deletion behavior, returns Wikipedia summaries with consistent fallbacks, and automatically wipes local chat history after ~2 minutes with a privacy notification.
