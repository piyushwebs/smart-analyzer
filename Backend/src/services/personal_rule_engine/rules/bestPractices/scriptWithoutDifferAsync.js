  // rules/performance/scriptWithoutdifferAsync.js

function scriptWithoutdifferAsync($) {

    const externalScripts = $("script[src]");

    let blockingScriptCount = 0;

    externalScripts.each((index, element) => {

        const hasAsync = $(element).attr("async") !== undefined;
        const hasDefer = $(element).attr("defer") !== undefined;

        if (!hasAsync && !hasDefer) {
            blockingScriptCount++;
        }

    });

    if (blockingScriptCount > 0) {

        return {
            ruleId: "script-without-async-defer",
            rule: "Scripts Without Async or Defer",
            category: "Performance",
            severity: "Moderate",
            passed: false,
            message: `${blockingScriptCount} external script(s) are missing both async and defer attributes.`,
            helpUrl: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/script",
            recommendation:
                "Use the async or defer attribute on external scripts whenever appropriate to reduce render-blocking."
        };

    }

    return null;
}

module.exports = scriptWithoutdifferAsync;