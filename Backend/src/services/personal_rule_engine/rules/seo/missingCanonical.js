// rules/seo/missingCanonical.js

function missingCanonical($) {

    const canonicalTag = $('link[rel="canonical"]').first();
    const canonicalHref = canonicalTag.attr("href");

    if (
        canonicalTag.length === 0 ||
        !canonicalHref ||
        canonicalHref.trim() === ""
    ) {
        return {
            ruleId: "missing-canonical",
            rule: "Missing Canonical Tag",
            category: "SEO",
            severity: "Moderate",
            passed: false,
            message: "The page does not contain a valid canonical link tag.",
            helpUrl:"https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls",
            recommendation:
                "Add a <link rel='canonical' href='https://example.com/page'> tag inside the <head> section."
        };
    }

    return null;
}

module.exports = missingCanonical;