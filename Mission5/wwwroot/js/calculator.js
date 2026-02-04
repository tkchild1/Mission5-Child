$(document).ready(function () {
    $('#calculateBtn').click(function () {
        // Get the hours value
        var hours = $('#hoursInput').val();

        // Clear any previous error messages
        $('#errorMessage').hide();
        $('#errorMessage').text('');

        // Validate input
        if (hours === '' || hours === null) {
            $('#errorMessage').text('Please enter the number of hours.').show();
            $('#totalCost').val('');
            return;
        }

        hours = parseFloat(hours);

        if (isNaN(hours) || hours <= 0) {
            $('#errorMessage').text('Please enter a positive number for hours.').show();
            $('#totalCost').val('');
            return;
        }

        // Calculate total
        var hourlyRate = 25.00;
        var total = hours * hourlyRate;

        // Display result
        $('#totalCost').val('$' + total.toFixed(2));
    });

    // Optional: Clear error message when user starts typing
    $('#hoursInput').on('input', function () {
        $('#errorMessage').hide();
    });
});