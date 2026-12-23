// rules/seo/missingViewport.js

function missingViewport($) {

    const viewportTag = $('meta[name="viewport"]').first();
    const content = viewportTag.attr("content");

    if (
        viewportTag.length === 0 ||
        !content ||
        content.trim() === ""
    ) {
        return {
            ruleId: "missing-viewport",
            rule: "Missing Viewport Meta Tag",
            category: "SEO",
            severity: "Moderate",
            passed: false,
            message: "The page does not contain a valid viewport meta tag.",
            helpUrl:"https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/meta/name/viewport",
            recommendation:
                "Add <meta name='viewport' content='width=device-width, initial-scale=1.0'> inside the <head> section."
        };
    }

    return null;
}

module.exports = missingViewport;