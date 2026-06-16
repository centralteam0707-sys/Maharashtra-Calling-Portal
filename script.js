// script.js - Advanced Application Logic with "Other" Validation Configuration

const SCRIPT_URL = "https://script.google.com/macros/s/AKfycbxiAmBvFKHvBfzc_28hxg0PCuHlXSb__rOEtmKQF9Iyo5ujON0EZD1MPJGgzTHZLBPH/exec";

const districtData = {
  "Ahmadnagar": ["Rupali Raosaheb Gaikwad", "Rohini Ashok Kamble", "Vaishnavi Navnath Chavhan", "Rina Rohidas Virkar", "Sushmita Baburao Jadhav", "Suvarna Hiraman Hiray"],
  "Akola": ["Ashavini Bhise", "Kalyani Agarkar", "Mamta Ingale", "Meena Kirtikumar Ingle", "Meghali Bandu Zaskar", "Nisha Ambadas Wahurwagh", "Payal Sunil Deshmukh", "Pooja Amburkar", "Pratidnya Milind Gawai", "Vijaya Digamber Dalvi"],
  "Amravati": ["Anushka Khedkar", "Damini Kishor Narwade", "Gauri Haribhau Rao", "Janvi Ravindra Pawar", "Kalpana Dinesh Dhage", "Manisha Surendra Chavhan", "Sneha Vinodrao Borkar", "Vishakha Bharat Naik", "Pranita Hivrale", "Sakshi Shinde", "Madhuri Sable", "Gauri Shyam Tonpe"],
  "Beed": ["Sarthak Sunil Ghungale", "Aditi Mohan Yede", "Priti Kritikumar Shete", "Shaikh Nuzefa Shaikh Sikandar"],
  "Bhandara": ["Ashwini Sukhadeo Taywade", "Dhanshri Anil Raghorte", "Karishma Kushan Wanjari", "Payal Sahadeo Chopkar", "Sakshi Tighare", "Triveni Gulab Wadibasme"],
  "Buldhana": ["Arti Baban Jadhao", "Gayatri Ajay Panditkar", "Manisha Rahul Manatkar", "Payal Lokhande"],
  "Chandrapur": ["Achal Premanand Chiwande", "Arti Jayprakash Asutkar", "Madhuri Premanand Chiwande", "Shubhangi Ishwar Akkewar", "Sneha Jiwne", "Smita Vivekrao Raut"],
  "Chhatrapati Sambhajinagar": ["Indrayani Ravindra Waykos", "Rani Shivaji Tayade", "Ashwini Ganesh Malode", "Sarita  Pande", "Soni  Kadam", "Nisha  Rathod", "Mandakini Santosh Kharat", "Sandhya Sanjay Jadhav", "Pooja Dipak Misal", "Bhakti Gajanan Dhage"],
  "Dhule": ["Madhuri Jagdish Hire", "Saniya Jakir Khatik", "Chandrakala Khushalgiri Gosavi", "Pratibha Rahul Yadav", "Yamini   Baviskar Nitin", "Savita  Kishor Pagare", "Sushmita  Sagar Marathe", "Komal Girish Nikam", "Urvashi Paras Chatre", "Vaishnavi Vijay More", "Disha Dinkar Kachave", "Ashwini Rakesh Chaudhari", "Nisha Manikrao Ahire"],
  "Gadchiroli": ["Rupali Suraj Saosakde", "Sakshi Sandip Vairagade"],
  "Gondia": ["Kajal Raju Wadhai", "Khushbhu Deepak Gaidhane", "Sakshi Ambule"],
  "Hingoli": ["Pallavi  Khillare", "Puja   Jadhav", "Pooja  Sable", "Kanhopatra   Guhade", "Sakhu  Sonule", "Rani Vinayak Jagtap"],
  "Jalgaon": ["Gita Kailas Koli", "Rajeshri Gajanan Patil", "Yamini Digambar Koli"],
  "Jalna": ["Manda Shankar Fulzade", "Kanhopatra  Pithore", "Nikita  Sathe", "Pooja  Rathod", "Manisha   Nirmal", "Savita   Babar", "Rutuja Pandit Jagdane", "Vaishali Shivaji Pawar", "Priti Sanjay Gajare"],
  "Kokan": ["Shreya Dhananjay Parkar", "Pragati Manohar Mestry"],
  "Kolhapur": ["Ankita Prakash Mhalungekar", "Sfurti Kishor Mane", "Vaishnavi Sachin Sutar", "Shivani Suresh Powar", "Adarsh Milind Sawant", "Arya Patil", "Arati Anurag Deshmukh", "Saniya Gafar Tahsildar", "Rutuja Dorkar", "Mayuri Rangrao Rabade", "Nikita Gaikwad", "Bismilla Watangi", "Mayuri Ananda Kholape"],
  "Kolhapur-Ichalkaranji": ["Sakshi Patil", "Manisha Patil", "Gouri Kudale", "Nayan More"],
  "Latur": ["Siddhata Siddharth Bhise", "Reshma  Navnath Kamble", "Mandakini Chandrakant Mahapure", "Pranali  Randive", "Pranali Rahul Dixit", "Muskan Mustafa Kubde", "Kaushalya Bhagvan Kamble"],
  "Nagpur": ["Aastha Indrajeet Thakre", "Aishwarya Shankar Mandhare", "Ankita Ravi Shinganjude", "Ayshu Ajay Paytode", "Bharti Ashish Bute", "Janvi Dnyaneshwar Bawane", "Jaya Rambhau Khetri", "Kirti Ravi Andhare", "Mamta Vilas Kawale", "Pranoti Ramuji Koparkar", "Roshani Nilesh Kopre", "Seema Dhiraj Paraye", "Snehal Dnyaneshwar Sirsat"],
  "Nanded": ["Satvshila  Parsode", "Maya   Athawale", "Pornima   Kamble", "Chetana   Jadhav", "Pratiksha Rohit Sonale"],
  "Nandurbar": ["Vibha Dinesh Rajput", "Diksha Sahebrao Shinde", "Roshani Kantilal Tadvi", "Jyoti Ravindra Padvi", "Hemangi Dilip Baviskar"],
  "Nashik": ["Mamata  Devendrasing Pawar", "Jayshri Sangramsing Jadhav", "Kanchan Milind Bhadange", "Vaishnavi Anil Ahire", "Kaveri  Shivaji Nikam", "Janhavi Suresh Pawar", "Manasi Manojkumar Malve"],
  "Parbhani": ["Namrata Rajesh Shivanikar", "Shradha Marotrao Langote", "Anjali  Kamble", "Vaishali  Hajare", "Shital  Gaikwad", "Rutuja Yuvraj Ughade", "Kshitija Rajesh Deshmukh", "Sushma Vinit Khade", "Aayodhya Madhavrao Garud", "Sanchi Shyamsundar Kale"],
  "Pune": ["Prajakta Raju Jadhav", "Simran Nadim Shaikh"],
  "Sangli": ["Varsha Patil", "Smita Isapure", "Sakshi Gadade", "Amruta More", "Sonali Nikaji", "Saniya Jambhalikar", "Gauri Subhash Patil", "Maithili Chandrakant Waghmare", "Smita Sanjay Gurav", "Sonam Vikas Sakate", "Anjali Sankaje", "Mayuri Rajmane", "Pornima Kharade"],
  "Satara": ["Samruddhi Tulshidas Lohat", "Arpita Balkrushna Lohar", "Atharv Sachin Kachare"],
  "Solapur": ["Amin Najir Khatib", "Apurva Chandrakant Patil", "Lata Vitthal Yemul", "Vandana Somayya Chintakin", "Shivganga Waghamre", "Divya Vishal Mane", "Ayesha Harun Dakani", "Asmita Nikambe", "Shubham Waghmode", "Manisha Khandare", "Vasudha Bandpatte"],
  "Wardha": ["Abhilasha Subhasharao Hepat", "Amrapali Milind Bhagat", "Arati Kisanaji Madavi", "Chhakuli Prashant Vilayatkar", "Payal Bharat Madavi", "Dhanshri Watkar"],
  "Washim": ["Drushti Dadarao Ghughe", "Jayashree Vijay Jamkar"],
  "Yavatmal": ["Ankita Sunilrao Shivankar", "Kashish Devidas Kharbade", "Neha Arun Ramteke", "Neha Dilip Shirbhate", "Pranjali Sanjay Naukar", "Sakshi Kailas Paikrao", "Santoshi Marshetwar", "Suhani Uttam Jadhao", "Vaibhav Sahebrao Sathe", "Vaishnavi Shirbhate", "Devangana Sadashiv Dhakulkar"]
};

const districtSelect = document.getElementById('districtSelect');
const nameSelect = document.getElementById('nameSelect');
const customCallerWrapper = document.getElementById('customCallerWrapper');
const customCallerInput = document.getElementById('customCallerName');

Object.keys(districtData).sort().forEach(dist => {
    let opt = document.createElement('option'); opt.value = dist; opt.textContent = dist;
    districtSelect.appendChild(opt);
});

districtSelect.addEventListener('change', function() {
    nameSelect.innerHTML = '<option value="" selected disabled>-- Select Name --</option>';
    customCallerWrapper.classList.add('d-none');
    customCallerInput.value = '';
    customCallerInput.required = false;

    if (this.value) {
        nameSelect.disabled = false;
        districtData[this.value].sort().forEach(name => {
            let opt = document.createElement('option'); opt.value = name; opt.textContent = name;
            nameSelect.appendChild(opt);
        });
        
        let otherOpt = document.createElement('option');
        otherOpt.value = "OTHER_CUSTOM";
        otherOpt.textContent = "➕ Other / Name Not in List";
        nameSelect.appendChild(otherOpt);
    } else { 
        nameSelect.disabled = true; 
    }
    validateMath();
});

nameSelect.addEventListener('change', function() {
    if (this.value === "OTHER_CUSTOM") {
        customCallerWrapper.classList.remove('d-none');
        customCallerInput.required = true;
        customCallerInput.focus();
    } else {
        customCallerWrapper.classList.add('d-none');
        customCallerInput.required = false;
        customCallerInput.value = '';
    }
});

const totalNotConnectedInput = document.getElementById('totalNotConnected');
const totalAppointmentWDInput = document.getElementById('totalAppointmentWD');
const appointmentConfirmCallsInput = document.getElementById('appointmentConfirmCalls');
const metricFields = document.querySelectorAll('.metric-field');
const validationSummary = document.getElementById('validationSummary');
const currentSumEl = document.getElementById('currentSum');
const expectedTotalEl = document.getElementById('expectedTotal');
const mathStatusBadge = document.getElementById('mathStatusBadge');
const loadingSpinner = document.getElementById('loadingSpinner');

function validateMath() {
    validationSummary.classList.remove('d-none');
    let targetTotal = parseInt(totalNotConnectedInput.value) || 0;
    let sum = 0;
    metricFields.forEach(field => { sum += parseInt(field.value) || 0; });
    currentSumEl.textContent = sum;
    expectedTotalEl.textContent = targetTotal;

    if (sum === targetTotal && targetTotal > 0) {
        mathStatusBadge.textContent = "✓ Math Perfect";
        mathStatusBadge.className = "badge bg-success live-badge";
        validationSummary.className = "alert alert-success d-flex flex-wrap justify-content-between align-items-center mb-4";
        return true;
    } else {
        mathStatusBadge.textContent = "✗ Sum Mismatch";
        mathStatusBadge.className = "badge bg-danger live-badge";
        validationSummary.className = "alert alert-warning d-flex flex-wrap justify-content-between align-items-center mb-4";
        return false;
    }
}

totalNotConnectedInput.addEventListener('input', validateMath);
metricFields.forEach(f => { f.addEventListener('input', validateMath); });
totalAppointmentWDInput.addEventListener('input', validateMath);

document.getElementById('callerForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const form = this;
    const errorContainer = document.getElementById('errorContainer');
    const errorList = document.getElementById('errorList');
    errorContainer.classList.add('d-none'); errorList.innerHTML = '';
    
    let errors = [];

    let finalCallerName = nameSelect.value;
    if (nameSelect.value === "OTHER_CUSTOM") {
        let typedValue = customCallerInput.value.trim();
        if (!typedValue) {
            errors.push("<b>Mandatory Field Blank:</b> Since you selected 'Other', you must type the Caller Name.");
            customCallerInput.classList.add('is-invalid');
        } else {
            customCallerInput.classList.remove('is-invalid');
            finalCallerName = typedValue + " (New Entry)";
        }
    }

    if (!form.checkValidity() && errors.length === 0) errors.push("Please fill all necessary fields.");

    let totalNotConnected = parseInt(totalNotConnectedInput.value) || 0;
    let totalAppointmentWD = parseInt(totalAppointmentWDInput.value) || 0;
    let appointmentConfirmCalls = parseInt(appointmentConfirmCallsInput.value) || 0;
    let breakdownSum = 0;
    metricFields.forEach(f => { breakdownSum += parseInt(f.value) || 0; });

    if (breakdownSum !== totalNotConnected) errors.push(`Sum of fields (${breakdownSum}) must equal Total Not Connected (${totalNotConnected}).`);
    if (totalAppointmentWD < appointmentConfirmCalls) errors.push(`Confirmed W+D (${totalAppointmentWD}) must be &ge; Confirm Calls (${appointmentConfirmCalls}).`);

    if (errors.length > 0) {
        errorContainer.classList.remove('d-none');
        errors.forEach(err => { let li = document.createElement('li'); li.innerHTML = err; errorList.appendChild(li); });
        Swal.fire({ icon: 'error', title: 'Validation Failed' });
        return;
    }

    loadingSpinner.classList.remove('d-none');
    
    const payload = {
        district: districtSelect.value,
        callerName: finalCallerName,
        date: document.getElementById('dateInput').value,
        totalNotConnected: totalNotConnected,
        totalAppointmentWD: totalAppointmentWD,
        notPicked: document.getElementById('notPicked').value,
        outOfCoverage: document.getElementById('outOfCoverage').value,
        wrongNumber: document.getElementById('wrongNumber').value,
        numberBusy: document.getElementById('numberBusy').value,
        switchOff: document.getElementById('switchOff').value,
        deniedScreening: document.getElementById('deniedScreening').value,
        callBackLater: document.getElementById('callBackLater').value,
        familyCovered: document.getElementById('familyCovered').value,
        appointmentConfirmCalls: appointmentConfirmCalls
    };

    fetch(SCRIPT_URL, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
    })
    .then(() => {
        loadingSpinner.classList.add('d-none');
        Swal.fire({ icon: 'success', title: 'Data Sent!', text: 'Row updated successfully in your Google Sheet.' });
        form.reset();
        customCallerWrapper.classList.add('d-none');
        validationSummary.classList.add('d-none');
    })
    .catch(err => {
        loadingSpinner.classList.add('d-none');
        Swal.fire({ icon: 'error', title: 'Network Error', text: err.message });
    });
});

document.getElementById('callerForm').addEventListener('reset', function() {
    validationSummary.classList.add('d-none');
    errorContainer.classList.add('d-none');
    nameSelect.disabled = true;
    customCallerWrapper.classList.add('d-none');
    document.getElementById('callerForm').classList.remove('was-validated');
    customCallerInput.classList.remove('is-invalid');
});
