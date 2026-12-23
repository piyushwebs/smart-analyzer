// rules/seo/missingMetaDescr.js

function missingMetaDescr($) {

    const canonicalTag = $('meta[name="description"]').first();
    const canonicalHref = canonicalTag.attr("content");

    if (
        canonicalTag.length === 0 ||
        !canonicalHref ||
        canonicalHref.trim() === ""
    ) {
        return {
            ruleId: "missing-meta-description",
            rule: "Missing meta description",
            category: "SEO",
            severity: "Critical",
            passed: false,
            message: "The page does not contain a valid Meta Description .",
            helpUrl:"https://developers.google.com/search/docs/appearance/snippet",
            recommendation:
                "Add a <meta name='description' content='...'> tag inside the <head> section."
        };
    }

    return null;
}

module.exports = missingMetaDescr;