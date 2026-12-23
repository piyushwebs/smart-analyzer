// rules/performance/largeDomSize.js

function largeDomSize($) {

    const MAX_DOM_SIZE = 1500;

    const totalElements = $("*").length;

    if (totalElements > MAX_DOM_SIZE) {

        return {
            ruleId: "large-dom-size",
            rule: "Large DOM Size",
            category: "Performance",
            severity: "Moderate",
            passed: false,
            message: `The page contains ${totalElements} DOM elements, exceeding the recommended limit of ${MAX_DOM_SIZE}.`,
            helpUrl:"https://web.dev/articles/dom-size-and-interactivity",
            recommendation:
                "Reduce unnecessary HTML elements, simplify the page structure, and remove unused DOM nodes."
        };

    }

    return null;
}

module.exports = largeDomSize;