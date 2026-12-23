// rules/html/emptyHref.js

function emptyHref($) {

    const anchorTags = $("a");

    let emptyHrefCount = 0;

    anchorTags.each((index, element) => {

        const href = $(element).attr("href");

        if (!href || href.trim() === "") {
            emptyHrefCount++;
        }

    });

    if (emptyHrefCount > 0) {

        return {
            ruleId: "empty-href",
            rule: "Empty href Attribute",
            category: "HTML Quality",
            severity: "Moderate",
            passed: false,
            message: `${emptyHrefCount} anchor tag(s) have a missing or empty href attribute.`,
            helpUrl: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/a",
            recommendation:
                "Provide a valid href attribute for every anchor element."
        };

    }

    return null;
}

module.exports = emptyHref;