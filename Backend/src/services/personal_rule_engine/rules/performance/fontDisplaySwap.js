// rules/performance/fontDisplaySwap.js

function fontDisplaySwap($) {

    const styleTags = $("style");

    let hasFontFace = false;
    let hasFontDisplaySwap = false;

    styleTags.each((index, element) => {

        const css = $(element).html();

        if (!css) return;

        if (css.includes("@font-face")) {
            hasFontFace = true;
        }

        if (css.includes("font-display") && css.includes("swap")) {
            hasFontDisplaySwap = true;
        }

    });

    if (hasFontFace && !hasFontDisplaySwap) {

        return {
            ruleId: "font-display-swap",
            rule: "Missing font-display: swap",
            category: "Performance",
            severity: "Moderate",
            passed: false,
            message: "Custom fonts are used without 'font-display: swap'.",
            helpUrl:"https://developer.mozilla.org/en-US/docs/Web/CSS/@font-face/font-display",
            recommendation:
                "Add 'font-display: swap' inside every @font-face declaration."
        };

    }

    return null;

}

module.exports = fontDisplaySwap;