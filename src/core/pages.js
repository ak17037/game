// Links between the game's pages. On a real web host (Vercel serves the
// pages with cleanUrls) they are written without ".html", so the address bar
// shows /race instead of /race.html. Opened straight from disk or from the
// local dev server, the file names are needed for the links to resolve.
const clean = typeof location !== 'undefined'
  && /^https?:$/.test(location.protocol)
  && !/^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname);

export function page(name) {
  if (!clean) return `${name}.html`;
  return name === 'index' ? './' : name;
}
