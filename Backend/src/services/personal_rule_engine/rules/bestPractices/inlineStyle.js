// rules/bestPractices/inlineStyle.js

function inlineStyle($) {
  const styledElements = $("[style]");

  const affectedElements = [];

  styledElements.each((index, element) => {
    const style = $(element).attr("style");

    if (style && style.trim() !== "") {
      affectedElements.push(element.tagName);
    }
  });

  if (affectedElements.length > 0) {
    return {
      ruleId: "inline-style",
      rule: "Inline Styles",
      category: "Best Practices",
      severity: "Low",
      passed: false,
      message: `${affectedElements.length} element(s) use inline styles. Affected elements: ${affectedElements.join(", ")}.`,
      helpUrl: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/style",
      recommendation:
        "Move inline CSS into an external stylesheet or a <style> block to improve maintainability.",
    };
  }

  return null;
}

module.exports = inlineStyle;
