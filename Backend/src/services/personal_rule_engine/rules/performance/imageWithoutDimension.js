// rules/performance/imagesWithoutDimensions.js

function imagesWithoutDimensions($) {

    const images = $("img");

    let imagesMissingDimensions = 0;

    images.each((index, element) => {

        const width = $(element).attr("width");
        const height = $(element).attr("height");

        if (
            !width ||
            width.trim() === "" ||
            !height ||
            height.trim() === ""
        ) {
            imagesMissingDimensions++;
        }

    });

    if (imagesMissingDimensions > 0) {

        return {
            ruleId: "images-without-dimensions",
            rule: "Images Without Width/Height",
            category: "Performance",
            severity: "Moderate",
            passed: false,
            message: `${imagesMissingDimensions} image(s) are missing width and/or height attributes.`,
            helpUrl:"https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/img",
            recommendation:
                "Specify both width and height attributes on images to reduce layout shifts."
        };

    }

    return null;

}

module.exports = imagesWithoutDimensions;