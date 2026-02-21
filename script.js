document.getElementById("predictionForm").addEventListener("submit", function(e){
    e.preventDefault();

    let bp = document.getElementById("bp").value;
    let cholesterol = document.getElementById("cholesterol").value;
    let fever = document.getElementById("fever").checked;
    let headache = document.getElementById("headache").checked;
    let fatigue = document.getElementById("fatigue").checked;
    let nausea = document.getElementById("nausea").checked;
    let vomiting = document.getElementById("vomiting").checked;
    let cough = document.getElementById("cough").checked;
    let bodypain = document.getElementById("bodypain").checked;

    let result = document.getElementById("result");

    // Simple demo prediction logic
    // Disease Prediction Logic
    // BP & Cholesterol based prediction

if (bp === "Low" && cholesterol === "High") {
    result.innerHTML = `
        <b style="color:red;">Predicted Disease: Cardiovascular Risk</b><br><br>
        <b>Meaning:</b> Low blood pressure with high cholesterol may 
        indicate possible heart-related complications. Medical check-up is recommended.
    `;
}

else if (bp === "High" && cholesterol === "High") {
    result.innerHTML = `
        <b style="color:red;">Predicted Disease: Severe Cardiovascular Risk</b><br><br>
        <b>Meaning:</b> High blood pressure along with high cholesterol 
        significantly increases the risk of heart disease and stroke. 
        Immediate medical consultation is advised.
    `;
}

else if (bp === "Low" && cholesterol === "Low") {
    result.innerHTML = `
        <b style="color:orange;">Predicted Disease: Hypotension Risk</b><br><br>
        <b>Meaning:</b> Low blood pressure and low cholesterol may 
        cause dizziness, weakness, or fainting. Regular monitoring is suggested.
    `;
}

else if (bp === "Normal" && cholesterol === "Normal") {
    result.innerHTML = `
        <b style="color:green;">Predicted Disease: Healthy Condition</b><br><br>
        <b>Meaning:</b> Blood pressure and cholesterol levels are within 
        normal range. No major health risk detected.
    `;
}

else if (bp === "High" && cholesterol === "Low") {
    result.innerHTML = `
        <b style="color:red;">Predicted Disease: Hypertension Risk</b><br><br>
        <b>Meaning:</b> High blood pressure may increase the risk of 
        heart disease and stroke. Regular monitoring is advised.
    `;
}


else if (fever && cough && bodypain) {
        result.innerHTML = `
            <b style="color:red;">Predicted Disease: Influenza (Flu)</b><br><br>
            <b>Meaning:</b> A viral infection affecting the respiratory system.
        `;
}

else if (fever && nausea && vomiting) {
    result.innerHTML = `
        <b style="color:red;">Predicted Disease: Food Poisoning</b><br><br>
        <b>Meaning:</b> Food poisoning is caused by consuming contaminated 
        food. It may lead to nausea, vomiting, stomach pain, and weakness.
    `;
}

else if (headache && fatigue && !fever) {
    result.innerHTML = `
        <b style="color:orange;">Predicted Disease: Migraine</b><br><br>
        <b>Meaning:</b> Migraine is a severe headache often accompanied 
        by fatigue and sensitivity to light or sound.
    `;
}

else if (cough && fatigue && !fever) {
    result.innerHTML = `
        <b style="color:orange;">Predicted Disease: Common Cold</b><br><br>
        <b>Meaning:</b> Common cold is a mild viral infection that causes 
        cough, tiredness, and mild discomfort.
    `;
}

else if (fever && bodypain && fatigue) {
    result.innerHTML = `
        <b style="color:red;">Predicted Disease: Viral Fever</b><br><br>
        <b>Meaning:</b> Viral fever is caused by a viral infection and 
        usually includes fever, body pain, and weakness.
    `;
}

else if (!fever && !cough && !vomiting && !nausea && !bodypain && !fatigue && !headache) {
    result.innerHTML = `
        <b style="color:green;">Predicted Disease: Healthy Condition</b><br><br>
        <b>Meaning:</b> No significant symptoms detected. 
        The patient appears healthy.
    `;
}

else {
    result.innerHTML = `
        <b style="color:red;">Predicted Disease: Mild Infection - Doctor Consultation Recommended</b><br><br>
        <b>Meaning:</b> Symptoms indicate a minor infection. 
        If symptoms persist, consult a doctor.
    `;
}

});
