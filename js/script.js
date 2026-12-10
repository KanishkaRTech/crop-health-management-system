// ===============================
// CROP HEALTH MANAGEMENT SYSTEM
// JAVASCRIPT
// ===============================


// ---------- REGISTER PAGE ----------

var registerForm = document.getElementById("registerForm");

if (registerForm) {

    var savedUserForRegister =
        localStorage.getItem("farmer");

    // If details already exist, show them in the form
    if (savedUserForRegister) {

        var oldUser =
            JSON.parse(savedUserForRegister);

        document.getElementById("regName").value =
            oldUser.name;

        document.getElementById("regMobile").value =
            oldUser.mobile;

        document.getElementById("regEmail").value =
            oldUser.email;

        document.getElementById("regLocation").value =
            oldUser.location;
    }


    registerForm.addEventListener("submit", function(event) {

        event.preventDefault();


        var name =
            document.getElementById("regName").value.trim();

        var mobile =
            document.getElementById("regMobile").value.trim();

        var email =
            document.getElementById("regEmail").value.trim();

        var password =
            document.getElementById("regPassword").value;

        var location =
            document.getElementById("regLocation").value.trim();


        if (name == "" ||
            mobile == "" ||
            email == "" ||
            password == "" ||
            location == "") {

            document.getElementById("registerMessage").innerHTML =
                "Please fill in all the details.";

            return;
        }


        var user = {

            name: name,

            mobile: mobile,

            email: email,

            password: password,

            location: location

        };


        // Save registration details

        localStorage.setItem(
            "farmer",
            JSON.stringify(user)
        );


        // User is not automatically logged in

        localStorage.setItem(
            "loggedIn",
            "false"
        );


        document.getElementById("registerMessage").innerHTML =
            "Registration successful! Redirecting to login...";


        setTimeout(function() {

            window.location.href =
                "login.html";

        }, 1000);

    });

}



// ---------- LOGIN PAGE ----------

var loginForm =
    document.getElementById("loginForm");


if (loginForm) {

    loginForm.addEventListener("submit", function(event) {

        event.preventDefault();


        var loginId =
            document.getElementById("loginId").value.trim();


        var loginPassword =
            document.getElementById("loginPassword").value;


        var savedUser =
            localStorage.getItem("farmer");


        if (savedUser) {

            var user =
                JSON.parse(savedUser);


            if (
                (loginId == user.email ||
                 loginId == user.mobile)
                &&
                loginPassword == user.password
            ) {

                localStorage.setItem(
                    "loggedIn",
                    "true"
                );


                window.location.href =
                    "dashboard.html";

            }

            else {

                document.getElementById("loginMessage").innerHTML =
                    "Invalid email/mobile number or password.";

            }

        }

        else {

            document.getElementById("loginMessage").innerHTML =
                "Please register first.";

        }

    });

}



// ---------- DASHBOARD PAGE ----------

var welcomeName =
    document.getElementById("welcomeName");


if (welcomeName) {

    var savedUser =
        localStorage.getItem("farmer");


    if (savedUser) {

        var user =
            JSON.parse(savedUser);


        welcomeName.innerHTML =
            "Welcome, " + user.name + "!";

    }

    else {

        welcomeName.innerHTML =
            "Welcome, Farmer!";

    }

}



// ---------- LOGOUT ----------

var logoutBtn =
    document.getElementById("logoutBtn");


if (logoutBtn) {

    logoutBtn.addEventListener("click", function() {

        // Only remove login status
        // Do NOT remove farmer details

        localStorage.setItem(
            "loggedIn",
            "false"
        );


        window.location.href =
            "login.html";

    });

}



// ---------- IMAGE PREVIEW ----------

var cropImage =
    document.getElementById("cropImage");


if (cropImage) {

    cropImage.addEventListener("change", function() {

        var imagePreview =
            document.getElementById("imagePreview");


        if (cropImage.files.length > 0) {

            var image =
                cropImage.files[0];


            imagePreview.src =
                URL.createObjectURL(image);


            imagePreview.style.display =
                "block";

        }

    });

}



// ---------- REPORT PAGE ----------

var reportForm =
    document.getElementById("reportForm");


if (reportForm) {

    reportForm.addEventListener("submit", function(event) {

        event.preventDefault();


        var crop =
            document.getElementById("crop").value.trim();


        var cropName =
            crop.toLowerCase();


        var part =
            document.getElementById("part").value;


        var symptoms =
            document.getElementById("symptoms").value.trim();


        var duration =
            document.getElementById("duration").value.trim();


        var area =
            document.getElementById("area").value.trim();


        var weather =
            document.getElementById("weather").value;


        var spreading =
            document.getElementById("spreading").value;


        var soil =
            document.getElementById("soil").value;


        var ph =
            document.getElementById("ph").value;


        var symptomText =
            symptoms.toLowerCase();



        // ---------- DEFAULT RESULT ----------

        var problem =
            "Unable to identify confidently";


        var confidence =
            "Low";


        var urgency =
            "Medium";


        var reason =
            "The entered crop or symptoms do not have a sufficient match in the current knowledge base.";


        var action =
            "Please consult an agricultural expert for further verification.";


        var prevention =
            "Monitor the crop regularly and maintain proper field conditions.";



        // ---------- TOMATO ----------

        if (
            cropName == "tomato" &&
            part == "Leaf" &&
            (
                symptomText.includes("yellow") ||
                symptomText.includes("brown") ||
                symptomText.includes("spot")
            )
        ) {

            problem =
                "Possible Tomato Early Blight";


            confidence =
                "High";


            urgency =
                "High";


            reason =
                "The crop, affected part and leaf symptoms show a strong match.";


            action =
                "Remove badly affected leaves and monitor the crop regularly.";


            prevention =
                "Maintain proper spacing, avoid excess moisture on leaves and keep the field clean.";

        }



        // ---------- PADDY ----------

        else if (
            cropName == "paddy" &&
            part == "Leaf" &&
            (
                symptomText.includes("brown") ||
                symptomText.includes("spot")
            )
        ) {

            problem =
                "Possible Paddy Brown Spot";


            confidence =
                "High";


            urgency =
                "Medium";


            reason =
                "Brown spots on paddy leaves show a possible match with the stored information.";


            action =
                "Monitor the affected area and maintain proper field conditions.";


            prevention =
                "Use healthy planting material and maintain proper crop management.";

        }



        // ---------- POTATO ----------

        else if (
            cropName == "potato" &&
            part == "Leaf" &&
            (
                symptomText.includes("brown") ||
                symptomText.includes("dark")
            )
        ) {

            problem =
                "Possible Potato Leaf Disease";


            confidence =
                "Medium";


            urgency =
                "Medium";


            reason =
                "The crop and observed leaf symptoms show a possible match.";


            action =
                "Remove severely affected plant parts and monitor nearby plants.";


            prevention =
                "Maintain proper spacing and avoid excessive moisture.";

        }



        // ---------- SAVE REPORT ----------

        var report = {

            crop: crop,

            part: part,

            symptoms: symptoms,

            duration: duration,

            area: area,

            weather: weather,

            spreading: spreading,

            soil: soil,

            ph: ph,

            problem: problem,

            confidence: confidence,

            urgency: urgency,

            reason: reason,

            action: action,

            prevention: prevention

        };



        // ---------- GET OLD REPORTS ----------

        var reports =
            localStorage.getItem("reports");


        if (reports) {

            reports =
                JSON.parse(reports);

        }

        else {

            reports = [];

        }



        // ---------- ADD NEW REPORT ----------

        reports.push(report);



        // ---------- SAVE REPORTS ----------

        localStorage.setItem(
            "reports",
            JSON.stringify(reports)
        );



        // ---------- SAVE LATEST RESULT ----------

        localStorage.setItem(
            "latestResult",
            JSON.stringify(report)
        );



        // ---------- OPEN RESULT PAGE ----------

        window.location.href =
            "result.html";

    });

}



// ---------- RESULT PAGE ----------

var resultContent =
    document.getElementById("resultContent");


if (resultContent) {

    var latestResult =
        localStorage.getItem("latestResult");


    if (latestResult) {

        var result =
            JSON.parse(latestResult);


        resultContent.innerHTML =

            "<h4>Possible Problem: " +
            result.problem +
            "</h4>" +

            "<p><strong>Confidence:</strong> " +
            result.confidence +
            "</p>" +

            "<p><strong>Urgency:</strong> " +
            result.urgency +
            "</p>" +

            "<p><strong>Reason:</strong> " +
            result.reason +
            "</p>" +

            "<p><strong>Immediate Action:</strong> " +
            result.action +
            "</p>" +

            "<p><strong>Prevention:</strong> " +
            result.prevention +
            "</p>";

    }

    else {

        resultContent.innerHTML =
            "<p>No report available.</p>";

    }

}



// ---------- HISTORY PAGE ----------

var historyBody =
    document.getElementById("historyBody");


if (historyBody) {

    var savedReports =
        localStorage.getItem("reports");


    if (savedReports) {

        var reports =
            JSON.parse(savedReports);


        historyBody.innerHTML = "";


        for (
            var i = 0;
            i < reports.length;
            i++
        ) {

            historyBody.innerHTML +=

                "<tr>" +

                "<td>" +
                (i + 1) +
                "</td>" +

                "<td>" +
                reports[i].crop +
                "</td>" +

                "<td>" +
                reports[i].symptoms +
                "</td>" +

                "<td>" +
                reports[i].problem +
                "</td>" +

                "<td>" +
                reports[i].urgency +
                "</td>" +

                "</tr>";

        }

    }

    else {

        historyBody.innerHTML =
            "<tr>" +
            "<td colspan='5'>" +
            "No reports available." +
            "</td>" +
            "</tr>";

    }

}



// ---------- AGRICULTURAL EXPERT PAGE ----------

var expertForm =
    document.getElementById("expertForm");


if (expertForm) {

    expertForm.addEventListener("submit", function(event) {

        event.preventDefault();


        var expertMessage =
            document.getElementById("expertMessage");


        expertMessage.innerHTML =
            "Your consultation request has been submitted successfully. An agricultural expert can review the reported problem.";


        expertMessage.style.display =
            "block";

    });

}