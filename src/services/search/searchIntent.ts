/**
 * Lightweight intent gate deciding whether `web_search` and `read_url` tools
 * should be exposed to the model for a given user message.
 *
 * Small local models (1B-3B) eagerly invoke `web_search` on casual greetings
 * like "Hello, what's up?" whenever search tools are present in `tools`,
 * ignoring negative system-prompt rules. Withholding search tools unless the
 * prompt asks for online/live/URL lookup prevents spurious web searches.
 */

const URL_OR_DOMAIN_RE =
  /(https?:\/\/|www\.|\b[a-z0-9-]+\.(com|org|net|io|uz|ru|ai|dev|edu|gov|co|uk)\b)/i;

const EXPLICIT_SEARCH_RE =
  /\b(search|look\s*up|google|browse|online|internet|website|webpage|link|url|source|cite|qidir\w*|izla\w*|internet\w*|sayt\w*|tarmoq\w*|veb\w*|manba\w*|найди\w*|поищи\w*|погугли\w*|интернет\w*)\b/i;

const LIVE_DATA_RE =
  /\b(today|right\s+now|currently|latest|breaking|news|weather|forecast|temperature|exchange\s+rate|stock\s+price|bitcoin|crypto|usd|eur|score|match|winner|202[5-9]|203\d|bugun\w*|hozir\w*|oxirgi|so['’]?nggi|yangilik\w*|xabar\w*|ob-?havo\w*|harorat\w*|valyuta\w*|kurs\w*|dollar\w*|narx\w*|сегодня|сейчас|новости\w*|погода\w*)\b/i;

export function shouldAttachWebSearch(userText: string): boolean {
  const text = userText.trim();
  if (!text) {
    return false;
  }
  return (
    URL_OR_DOMAIN_RE.test(text) ||
    EXPLICIT_SEARCH_RE.test(text) ||
    LIVE_DATA_RE.test(text)
  );
}
