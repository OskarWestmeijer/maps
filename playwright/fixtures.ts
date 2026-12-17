import { expect, test as base } from '@playwright/test';

const LOCAL_HOSTS = new Set(['localhost', '127.0.0.1']);

// Keep e2e runs hermetic: only the preview server is reachable. Third-party requests
// (e.g. the Umami analytics script) are aborted, because a hanging external host delays
// the page's "load" event and times out page.goto — which happens on GitHub runners.
export const test = base.extend({
	context: async ({ context }, use) => {
		await context.route(
			(url) => !LOCAL_HOSTS.has(url.hostname),
			(route) => route.abort()
		);
		await use(context);
	}
});

export { expect };
