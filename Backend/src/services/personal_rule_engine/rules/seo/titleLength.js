// rules/seo/titleLength.js

function titleLength($) {

    const titleTag = $("title").first();
    const titleText = titleTag.text().trim();

    // If title doesn't exist, let missingTitle.js handle it
    if (titleTag.length === 0 || !titleText) {
        return null;
    }

    if (titleText.length > 60) {
        return {
            ruleId: "title-length",
            rule: "Title Length Exceeded",
            category: "SEO",
            severity: "Basic",
            passed: false,
            message: `The title contains ${titleText.length} characters, exceeding the recommended limit of 60.`,
            helpUrl:"https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/title",
            recommendation: "Keep the title between 50 and 60 characters."
        };
    }

    return null;
}

module.exports = titleLength;