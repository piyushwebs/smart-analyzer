function formsWithoutActions($)
{
  const forms = $("form");

  let missingActionCount = 0;

  forms.each((index,element) =>{
    const action = $(element).attr("action");

    if(!action || action.trim === "")
    {
      missingActionCount = 0;
    }
  });

  if(missingActionCount>0)
  {
      return {
        ruleId:"forms-without-action",
        rule:"Forms Without Action",
        category:"Best Practices",
        severity:"Moderate",
        passed:true,
        message:`${missingActionCount} form(s) have a missing or empty action attribute`,
        helpUrl: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/form",
        reccomendation:
        "provide a valid action attribute so the form knows where to submit its data."
      };
  }
  return null;
}


module.exports = formsWithoutActions;