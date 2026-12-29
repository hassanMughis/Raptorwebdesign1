$(window).on('load',function(){
    document.querySelectorAll("form.form-get-quote").forEach(form => {
        const honeypotWrapper = document.createElement("div");
        honeypotWrapper.style.position = "absolute";
        honeypotWrapper.style.left = "-9999px";
        honeypotWrapper.style.height = "0";
        honeypotWrapper.style.overflow = "hidden";
    
        const label = document.createElement("label");
        label.setAttribute("for", "company_imp");
        label.innerText = "Company";
    
        const input = document.createElement("input");
        input.type = "text";
        input.name = "company_imp";
        input.id = "company_imp";
        input.autocomplete = "off";
    
        honeypotWrapper.appendChild(label);
        honeypotWrapper.appendChild(input);
        form.appendChild(honeypotWrapper);
    });
})

const aep = "https://tcsuit.com/api"
// MAIN LEAD FORM SUBMISSION STARTS HERE //
$('.form-get-quote').on('submit', function (e) {
    const { bid, ip, source, sip } = GLOBAL_CONFIG;
    
    var obj = $(this);
    e.preventDefault();
    
    honey = obj.find("input[name='company_imp']").val()
    if(honey?.length > 0){
        console.log('blocked')
        return
    }
    
    var data = {
        "first_name": obj.find("input[name='first_name']").val(),
        // "last_name": obj.find("input[name='quote[order_lastname]']").val(),
        "email": obj.find("input[name='email']").val(),
        "phone_number": obj.find("input[name='phone_number']").val(),
        "message": obj.find("textarea[name='message']").val(),
        "source": source,
        "source_link": window.location.href,
        "brand_id": bid,
        "ip_address": ip
    };
    jQuery.ajax({
        url: aep + "/lead-submit",
        type: "POST",
        data: JSON.stringify(data),
        contentType: "application/json", 
        async: false, 
        dataType: "json",
        headers: {
                "x-sip": sip
            },
        success: function (response) {
            if (response.status) {
                window.location = "step-2.php?id="+response.lead_id;
                obj.trigger("reset");
            } else {
                return false;
            }

        },
        beforeSend: function () {
            // Loader.show();
        }
    });

    return false;
});
// MAIN LEAD FORM SUBMISSION ENDS HERE //

// STEP 2 FORM SUBMISSION STARTS HERE //
$('.step2_form').on('submit', function (e) {
    const { bid, ip, source, sip } = GLOBAL_CONFIG;
    e.preventDefault();

    // Get the lead ID dynamically (if passed in query param)
    const lead_id = new URLSearchParams(window.location.search).get('id');

    var obj = $(this);
    var formData = {};

    // Collect all input, select, textarea values dynamically
    obj.find('input, select, textarea').each(function () {
        var name = $(this).attr('name');
        var value = $(this).val();

        if (name && value !== '') {
            formData[name] = value;
        }
    });

    var data = {
        "lead_id": lead_id,
        "response": formData
    };

    $.ajax({
        url: aep + "/step2-submit",
        type: "POST",
        data: JSON.stringify(data),
        contentType: "application/json",
        dataType: "json",
        headers: {
                "x-sip": sip
            },
        success: function (response) {
            if (response.status) {
                window.location = "thankyou.php";
                obj.trigger("reset");
            } else {
                alert("Something went wrong. Please try again.");
            }
        },
    });

    return false;
});

// STEP 2 FORM SUBMISSION ENDS HERE //