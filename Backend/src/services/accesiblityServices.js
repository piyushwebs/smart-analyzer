const puppeteer = require("puppeteer");
const fs = require("fs");
const path = require("path");
const axeCore = require("axe-core");
const cheerio = require("cheerio");
const {analyseThroughRuleEngine} = require("./personal_rule_engine/index");

// 4. Global browser instance to reuse across requests
let globalBrowser = null;


console.log("Puppeteer executable path:", puppeteer.executablePath());
console.log(
  "Chrome executable exists:",
  require("fs").existsSync(puppeteer.executablePath())
);

const getBrowser = async () => {
  if (!globalBrowser) {
    globalBrowser = await puppeteer.launch({
      headless: true, // Run headless for max speed
      args: [
        '--no-sandbox', 
        '--disable-setuid-sandbox', 
        '--disable-dev-shm-usage', // Recommended for better memory management
        '--disable-gpu' // Disabling GPU for stability
      ]
    });
  }
  return globalBrowser;
};


const scanUsingRuleEngine = async (page) => 
{
    // Now we will get html content 
    const html = await page.content();
    
    const $ = cheerio.load(html);
    const result_rule_engine = analyseThroughRuleEngine($);

    const formattedRuleViolations = result_rule_engine.map(rule => ({
    id: rule.ruleId,
    impact: rule.severity.toLowerCase(),
    description: rule.message,
    help: rule.rule,
    helpUrl: rule.helpUrl,
    category: rule.category,
    recommendation: rule.recommendation
}));

return formattedRuleViolations;
}

exports.scanPage = async (url) => {
  let page = null;
  try {
    const browser = await getBrowser();
    page = await browser.newPage();

    // 2. Block unnecessary resources to speed up page load
    await page.setRequestInterception(true);
    page.on('request', (req) => {
      const resourceType = req.resourceType();
      if (['image', 'font', 'media', 'stylesheet'].includes(resourceType)) {
        req.abort();
      } else {
        req.continue();
      }
    });



    // 1. Optimize page loading (domcontentloaded + shorter timeout)
    await page.goto(url, {
      waitUntil: 'domcontentloaded',
      timeout: 15000, // 15 seconds max timeout
    });

    // Here we will send our page to personalised rule engine
    // const filePath = path.join(
    //   __dirname,
    //   "../Test_rule_engine_rules/missingTitle.html"
    // );

    // Reading the HTML file man for testing purpose only 
    // const html = fs.readFileSync(filePath, "utf-8");
    
    const result_rule_engine = await scanUsingRuleEngine(page);

    // console.log("These are the rules that are break using rule engine"+ JSON.stringify(result_rule_engine,null,2));  
    // console.log("These is something hmtl that is printed in backend " + html);
    // console.log("These is something that is provided to cheerio "+$);



    await page.addScriptTag({ content: axeCore.source });

    // 3. Optimize axe-core execution
    const results = await page.evaluate(async () => {
      return await axe.run({
        runOnly: {
          type: 'tag',
          values: ['wcag2a', 'wcag2aa'] // Only run necessary rules
        },
        rules: {
          'color-contrast': { enabled: false } // Disable heavy color contrast rule
        }
      });
    });
    const summary = {
      passes: results.passes.length,

      violations: (results.violations.length+result_rule_engine.length),
      inapplicable: results.inapplicable.length,
      timestamp: results.timestamp,
      url: results.url,
    };

    return {
      url: results.url,
      summary,
      violations:results.violations.concat(result_rule_engine),
      passes: results.passes,
      rawResult: results,
    };
  } catch (err) {
    console.error('Puppeteer/axe error: ', err);
    throw err;
  } finally {
    // 5. Crucial: Close the page to free memory, but leave the browser process running!
    if (page) {
      await page.close();
    }
  }
};


