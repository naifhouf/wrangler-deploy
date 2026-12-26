// Cloudflare Worker: serves this week's calendar with CORS so the bot page can read it.
export default {
  async fetch() {
    const r = await fetch('https://nfs.faireconomy.media/ff_calendar_thisweek.xml', { cf: { cacheTtl: 900, cacheEverything: true } });
    return new Response(r.body, { status: r.status, headers: {
      'content-type': 'text/xml; charset=utf-8',
      'access-control-allow-origin': '*',
      'cache-control': 'public, max-age=300' } });
  }
};
