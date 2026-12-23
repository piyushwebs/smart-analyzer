// rules/performance/renderBlockingScripts.js

function renderBlockingScripts($) {

    const scripts = $("head script[src]");

    let blockingScripts = 0;

    scripts.each((index, element) => {

        const hasDefer = $(element).attr("defer") !== undefined;
        const hasAsync = $(element).attr("async") !== undefined;

        if (!hasDefer && !hasAsync) {
            blockingScripts++;
        }

    });

    if (blockingScripts > 0) {

        return {
            ruleId: "render-blocking-scripts",
            rule: "Render Blocking Scripts",
            category: "Performance",
            severity: "Moderate",
            passed: false,
            message: `${blockingScripts} script(s) in the <head> are missing 'defer' or 'async'.`,
            helpUrl:"https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/script",
            recommendation:
                "Add 'defer' or 'async' to external scripts in the <head> to avoid blocking page rendering."
        };

    }

    return null;
}

module.exports = renderBlockingScripts;