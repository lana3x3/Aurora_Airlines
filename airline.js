// form validation by lana + dalal
function validateForm() {
    var name = document.forms["bookingFlight"]["name"].value;
    var birthday = document.forms["bookingFlight"]["birth"].value;  
    var email = document.forms["bookingFlight"]["email"].value;
    var password = document.forms["bookingFlight"]["password"].value;
    var fromcity = document.forms["bookingFlight"]["fromcity"].value;  
    var tocity = document.forms["bookingFlight"]["tocity"].value; 
    var flightdate = document.forms["bookingFlight"]["flightDate"].value;  
    var returnDate = document.forms["bookingFlight"]["returnDate"].value;  
    var passengers = document.forms["bookingFlight"]["passengers"].value;
    
    // default trip type is "One Way"
    var triptype = "One Way";
    if (document.getElementById("roundtrip").checked) {
        triptype = "Round Trip";
    }
    
    if (name == "") {
        alert("Please write your name");
        return false;
    }
    
    if (birthday == "") {
        alert("Please enter your birthday");
        return false;
    }
    
    // age check
    var today = new Date();
    var birthh = new Date(birthday);
    var age = today.getFullYear() - birthh.getFullYear();
    if (today.getMonth() - birthh.getMonth() < 0 || 
        (today.getMonth() - birthh.getMonth() == 0 && today.getDate() < birthh.getDate())) {
        age--;
    }

    if (age < 0) {
        alert("Please enter a valid age");
        return false;
    }

    if (age < 16) {
        alert("You must be at least 16 years old to book a flight");
        return false;
    }

    if (email == "") {
        alert("Please write your email");
        return false;
    }
    
    if (password == "") {
        alert("You must write a password");
        return false;
    }

    if (fromcity == "") {
        alert("Please select departure city");
        return false;
    }

    if (tocity == "") {
        alert("Please select destination city");
        return false;
    }

    if (flightdate == "") {
        alert("Please select flight date");
        return false;
    }

    if (triptype == "Round Trip" && returnDate == "") {
        alert("Please select return date for round trip");
        return false;
    }
    
    if (passengers == "" || passengers <= 0 || passengers > 20) {
        alert("Please enter a correct number of passengers within the range of (1 - 20)");
        return false;
    }
    
    alert("Your booking Confirmed successfully!\nName: " + name + "\nEmail: " + email + "\nPassengers: " + passengers);
    return true;  
}  

// Discount Calculator by dalal
window.onload = function() {
    // Return date functionality
    var returndatee = document.getElementById("returnDate");
    if (returndatee) {
        returndatee.disabled = true;

        var onewayBtn = document.getElementById("oneway");
        var roundtripBtn = document.getElementById("roundtrip");

        if (onewayBtn) {
            onewayBtn.onclick = function() {
                returndatee.disabled = true;
                returndatee.value = "";
            };
        }

        if (roundtripBtn) {
            roundtripBtn.onclick = function() {
                returndatee.disabled = false;
            };
        }
    }

    // Discount Calculator
    var calcButton = document.getElementById('calculator');
    if (calcButton) {
        calcButton.onclick = function() {
            var destin = document.getElementById('destination');
            var destinprice = parseFloat(destin.value);
            var ticktype = document.getElementById('ticket-type');
            var tickmulti = parseFloat(ticktype.value);
            var passengerno = document.getElementById('no-of-passengers');
            var passengernumber = parseInt(passengerno.value);

            if (!destinprice || isNaN(destinprice)) {
                alert("Please select a destination first");
                return false;
            }

            if (isNaN(passengernumber) || passengernumber < 1 || passengernumber > 20) {
                alert("Please enter a valid passenger count (1 - 20)");
                return;
            }

            var baseprice = destinprice * tickmulti * passengernumber;
            var discselect = document.querySelectorAll('input[name="discount"]:checked');
            var totaldisc = 0;
            var n = discselect.length;

            for (var i = 0; i < n; i++)
                totaldisc += parseFloat(discselect[i].value);

            var finalprice = baseprice - (baseprice * totaldisc);

            document.getElementById('base-price').textContent = baseprice.toFixed(2) + ' SR';
            document.getElementById('total-discount').textContent = (totaldisc * 100).toFixed(1) + '%';
            document.getElementById('final-price').textContent = finalprice.toFixed(2) + ' SR';

            var results = document.querySelector('.calc-results');
            if (results) {
                results.style.opacity = '0';
                setTimeout(function() {
                    results.style.opacity = '1';
                    results.style.transition = 'opacity 0.5s';
                }, 100);
            }
        };
    }
};