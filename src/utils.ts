function ensureTrailingSlash(url: URL): URL {
	if (!url.pathname.endsWith('/')) url.pathname += '/'
	return url
}

export function makeURL(host: string, ws = false): URL | undefined {
	let url: URL | undefined

	if (URL.canParse(host)) {
		url = new URL(host)
	} else if (URL.canParse(`http://${host}`)) {
		url = new URL(`http://${host}`)
	}

	if (url === undefined) return
	if (url.protocol !== 'http:' && url.protocol !== 'https:') return

	url = ensureTrailingSlash(url)

	if (ws) url.protocol = url.protocol === 'https:' ? 'wss:' : 'ws:'

	return url
}
