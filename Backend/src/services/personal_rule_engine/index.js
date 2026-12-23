const emptyHref = require("./rules/html/emptyHref");
const multipleH1 = require("./rules/html/multipleH1");
const missingCharset = require("./rules/html/missingCharSet");

const fontDisplaySwap = require("./rules/performance/fontDisplaySwap");
const imagesWithoutDimensions = require("./rules/performance/imageWithoutDimension");
const largeDomSize = require("./rules/performance/largeDomSize");
const missingPreconnect = require("./rules/performance/missingPreconnect");
const renderBlockingScripts = require("./rules/performance/renderingBlockingScripts");

const missingCanonical = require("./rules/seo/missingCanonical");
const missingMetaDescr = require("./rules/seo/missingMetaDesc");
const missingViewport = require("./rules/seo/missingViewport");
const titleLength = require("./rules/seo/titleLength");
const missingFavicon = require("./rules/seo/missingFavicon");
const missingOpenGraph = require("./rules/seo/missingOpenGraph");

const deprecatedTags = require("./rules/bestPractices/deprecatedTags");
const formsWithoutActions = require("./rules/bestPractices/formsWithoutActions");
const inlineStyle = require("./rules/bestPractices/inlineStyle");
const scriptWithoutdifferAsync = require("./rules/bestPractices/scriptWithoutDifferAsync");

exports.analyseThroughRuleEngine = ($) =>{
  issues = [];
  // Checking weather there is an issue or not



  // SEO
  const result_missing_canonical = missingCanonical($);
  const result_missing_Meta_Desc = missingMetaDescr($);
  const title_length = titleLength($);
  const result_missing_viewPort = missingViewport($);
  const result_missing_favIcon = missingFavicon($);
  const result_missing_openGraph = missingOpenGraph($);


  // performance
  const result_font_display_swap = fontDisplaySwap($);
  const result_image_without_dimension = imagesWithoutDimensions($);
  const result_large_dom_size= largeDomSize($);
  const result_missing_preconnect =missingPreconnect($);
  const result_render_blocking_script = renderBlockingScripts($);
  
  // HTML
  const result_empty_href = emptyHref($);
  const result_missing_char_set = missingCharset($); 
  const result_multiple_H1 = multipleH1($); 

  // Best Practicese
  const deprecated_tags = deprecatedTags($);
  const forms_without_actions = formsWithoutActions($);
  const inline_style = inlineStyle($);
  const script_without_differ_async = scriptWithoutdifferAsync($);


  // Creating an array so that we don't need to write if else condition for multiple times
  const rules_SEO = [
    result_missing_canonical,
    result_missing_Meta_Desc,
    title_length,
    result_missing_viewPort,
    result_missing_favIcon,
    result_missing_openGraph
  ]

  const rules_Performance = [
    result_font_display_swap,
    result_image_without_dimension,
    result_large_dom_size,
    result_missing_preconnect,
    result_render_blocking_script
  ]

  const rules_bestPractices = 
  [
    deprecated_tags,
    forms_without_actions,
    inline_style,
    script_without_differ_async
  ]

  const rules_html =
  [
    result_empty_href,
    result_multiple_H1,
    result_missing_char_set
  ]

  // if there is an issue add it to issue array
  // SEO
  for(rule of rules_SEO)
  {
    if(rule!=null)
    {
      issues.push(rule);
    }
  }

  // performance 
  for(rule of rules_Performance)
  {
    if(rule!=null)
    {
      issues.push(rule);
    }
  }

  // html
  for(rule of rules_html)
  {
    if(rule!=null)
    {
      issues.push(rule);
    }
  }

  // Best Practices
  for(rule of rules_bestPractices)
  {
    if(rule!=null)
    {
      issues.push(rule);
    }
  }
  
  return issues;

}