// rules/performance/missingPreconnect.js

function missingPreconnect($) {

    const googleFont = $('link[href*="fonts.googleapis.com"]');

    if (googleFont.length === 0) {
        return null;
    }

    const preconnect = $('link[rel="preconnect"][href*="fonts.googleapis.com"]');

    if (preconnect.length === 0) {

        return {
            ruleId: "missing-preconnect",
            rule: "Missing Preconnect",
            category: "Performance",
            severity: "Basic",
            passed: false,
            message: "Google Fonts are used without a preconnect hint.",
            helpUrl:"https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/rel/preconnect",
            recommendation:
                "Add <link rel='preconnect' href='https://fonts.googleapis.com'> to improve font loading performance."
        };

    }

    return null;
}

module.exports = missingPreconnect;