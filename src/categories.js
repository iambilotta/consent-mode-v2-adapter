// SPDX-License-Identifier: Apache-2.0
/**
 * Default GDPR-aligned cookie categories preset.
 *
 * Pure data. Not opinionated about which banner library you use; the shape
 * matches vanilla-cookieconsent v3 because that's the most common consumer,
 * but the autoClear regex/string list is the thing of value (which cookies
 * are typically set by GA4, Google Ads, Meta) and is reusable in any
 * banner library that supports an autoClear-equivalent feature.
 *
 * Italian Garante Privacy + EDPB guidance four-category split:
 *   - necessary: technical cookies, no consent required (art. 5(3) ePrivacy)
 *   - analytics: GA4 + similar (consent required, GDPR 6.1.a)
 *   - marketing: ad pixels, remarketing (consent required)
 *   - preferences: UI preferences + non-essential personalization
 */

export const defaultCategories = {
	necessary: {
		enabled: true,
		readOnly: true,
	},
	analytics: {
		autoClear: {
			cookies: [
				{ name: /^_ga/ },
				{ name: '_gid' },
				{ name: '_gat' },
			],
		},
	},
	marketing: {
		autoClear: {
			cookies: [
				{ name: /^_gcl/ },
				{ name: '_fbp' },
				{ name: '_fbc' },
				{ name: 'fr' },
				{ name: 'IDE' },
			],
		},
	},
	preferences: {},
};

/**
 * Merge user overrides onto the default category map. Use when you want the
 * baseline GDPR shape plus your stack's specific cookies.
 *
 * @param {object} [overrides]
 * @returns {object}
 */
export function buildCategories(overrides = {}) {
	const merged = { ...defaultCategories };
	for (const [id, config] of Object.entries(overrides)) {
		merged[id] = {
			...(defaultCategories[id] || {}),
			...config,
			autoClear: config?.autoClear ?? defaultCategories[id]?.autoClear,
		};
	}
	return merged;
}
