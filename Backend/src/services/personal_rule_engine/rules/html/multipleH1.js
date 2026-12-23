function multipleH1($)
{
    const h1Tags = $("h1");

    const headings = [];

    h1Tags.each((index, element) => {
        headings.push($(element).text().trim());
    });
    
    if(h1Tags.length>1)
    {
     
      return {
          ruleId: "multiple-h1",
          rule: "Multiple H1 Tags",
          category: "HTML",
          severity: "Basic",
          passed: false,
          message: `The page contains ${h1Tags.length } <h1> elements: ${headings} While HTML5 allows multiple H1 tags, using a single primary H1 is generally recommended for better document structure and SEO.`,
          helpUrl: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/Heading_Elements",
          recommendation:
          "Use a single primary <h1> for the main page heading and organize the remaining content using <h2>, <h3>, and lower-level headings where appropriate."
        };

      
    }
    return null;
}

module.exports = multipleH1;