function checkResult() {
  const staffId = document.getElementById("staffId").value.trim();
  const resultDiv = document.getElementById("result");

  // Clear old results
  resultDiv.innerHTML = "";

  // Check if staff ID exists in results database
  if (results[staffId]) {
    const staff = results[staffId];

    // Show staff name
    let output = `<h2>Results for ${staff.name}</h2>`;
    output += `
      <table>
        <tr>
          <th>Course</th>
          <th>Score</th>
          <th>Date</th>
          <th>Status</th>
        </tr>
    `;

    // Loop through all trainings
    staff.trainings.forEach(training => {
      // Logic for Pass/Fail
      let status = training.score >= 50 ? "Pass" : "Fail";
      let statusColor = status === "Pass" ? "green" : "red";

      output += `
        <tr>
          <td>${training.course}</td>
          <td>${training.score}%</td>
          <td>${training.date}</td>
          <td style="color:${statusColor}; font-weight:bold;">${status}</td>
        </tr>
      `;
    });

    output += "</table>";
    resultDiv.innerHTML = output;

  } else {
    // If staff ID not found
    resultDiv.innerHTML = `<p style="color:red; font-weight:bold;">
      ❌ No results found for Staff ID: ${staffId}
    </p>`;
  }
}