function missingOpenGraph($) {

    const requiredTags = [
        "og:title",
        "og:description",
        "og:image"
    ];

    const missingTags = [];

    requiredTags.forEach(tag => {

        const metaTag = $(`meta[property="${tag}"]`);

        if (metaTag.length === 0 || !(metaTag.attr("content") || "").trim()) {
            missingTags.push(tag);
        }

    });

    if (missingTags.length > 0) {

        return {
            ruleId: "missing-open-graph",
            rule: "Missing Open Graph Tags",
            category: "SEO",
            severity: "Basic",
            passed: false,
            message: `Missing Open Graph tags: ${missingTags.join(", ")}`,
            helpUrl:"https://ogp.me/",
            recommendation:
                "Add the required Open Graph meta tags (og:title, og:description, og:image) inside the <head> section to improve social media sharing."
        };

    }

    return null;
}

module.exports = missingOpenGraph;