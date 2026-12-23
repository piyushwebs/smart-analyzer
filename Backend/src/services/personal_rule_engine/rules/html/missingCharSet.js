// rules/html/missingCharset.js

function missingCharset($) {

    const charsetTag = $("meta[charset]").first();
    const charset = charsetTag.attr("charset");

    if (
        charsetTag.length === 0 ||
        !charset ||
        charset.trim() === ""
    ) {
        return {
            ruleId: "missing-charset",
            rule: "Missing Charset Declaration",
            category: "HTML Quality",
            severity: "Moderate",
            passed: false,
            message: "The page does not contain a valid charset declaration.",
            helpUrl: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/meta",
            recommendation:
                "Add <meta charset='UTF-8'> inside the <head> section."
        };
    }

    return null;
}

module.exports = missingCharset;