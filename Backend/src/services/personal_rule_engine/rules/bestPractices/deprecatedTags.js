// rules/bestPractices/deprecatedTags.js

function deprecatedTags($) {
  const deprecatedTagList = [
    "font",
    "center",
    "big",
    "strike",
    "tt",
    "acronym",
    "dir",
  ];

  const foundTags = [];

  deprecatedTagList.forEach((tag) => {
    const count = $(tag).length;

    if (count > 0) {
      foundTags.push(`${tag} (${count})`);
    }
  });

  if (foundTags.length > 0) {
    return {
      ruleId: "deprecated-tags",
      rule: "Deprecated HTML Tags",
      category: "Best Practices",
      severity: "Moderate",
      passed: false,
      message: `Deprecated HTML tag(s) found: ${foundTags.join(", ")}.`,
      helpUrl: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements",
      recommendation:
        "Replace deprecated tags with modern HTML elements and CSS.",
    };
  }

  return null;
}

module.exports = deprecatedTags;
