$(document).ready(function () {

    $("#calculateBtn").click(function () {

        let hours = parseFloat($("#hours").val());
        let rate = parseFloat($("#rate").val());

        // Clear old error
        $("#hoursError").text("");

        // Validation
        if (isNaN(hours) || hours <= 0) {
            $("#hoursError").text("Please enter a positive number of hours.");
            $("#total").val("");
            return;
        }

        let total = hours * rate;
        $("#total").val("$" + total.toFixed(2));
    });

});
