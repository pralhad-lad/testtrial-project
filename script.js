$(function() {
  var prof = 38, ent = 76, disc = 0.8; 

  function setPrices() {
    let size = $("#teamSize").val();
    if(size < 1) size = 1;
    if(size > 100) size = 100;
    $("#teamSize").val(size);

    var yearly = $("#billingToggle").prop("checked");
    var mult = yearly ? disc : 1;

    var p = (prof * mult * size).toFixed(2);
    var e = (ent * mult * size).toFixed(2);

    $("#professionalPrice").text("$" + p);
    $("#enterprisePrice").text("$" + e);
  }

  $("#teamSize, #billingToggle").on("input change", setPrices);
  setPrices();
});
