function missingFavicon($) {

    const hasFavicon = $("link").toArray().some(element => {
        const rel = ($(element).attr("rel") || "").toLowerCase();
        return rel.split(/\s+/).includes("icon");
    });

    if (!hasFavicon) {
        return {
            ruleId: "missing-favicon",
            rule: "Missing Favicon",
            category: "Best Practices",
            severity: "Basic",
            passed: false,
            message: "The webpage does not define a favicon.",
            helpUrl:"https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/rel#icon",
            recommendation:
                "Add a favicon using <link rel='icon' href='favicon.ico'> inside the <head> section."
        };
    }

    return null;
}

module.exports = missingFavicon;