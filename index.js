const careers = [
{
name: "Software Engineer",
skills: ["programming"],
interests: ["technology"],
education: ["bachelor", "master", "phd"],
description: "Develops software applications, websites, and tools."
},
{
name: "Data Scientist",
skills: ["programming", "data-analysis"],
interests: ["technology", "research"],
education: ["bachelor", "master", "phd"],
description: "Analyzes complex data to extract insights and trends."
},
{
name: "UX/UI Designer",
skills: ["design"],
interests: ["creative"],
education: ["bachelor", "master"],
description: "Designs user interfaces and enhances user experience."
},
{
name: "Digital Marketing Specialist",
skills: ["marketing"],
interests: ["business"],
education: ["bachelor"],
description: "Plans and executes online marketing campaigns."
},
{
name: "Financial Analyst",
skills: ["finance"],
interests: ["finance", "business"],
education: ["bachelor", "master"],
description: "Analyzes financial data to guide investment decisions."
},
{
name: "Cybersecurity Analyst",
skills: ["cybersecurity"],
interests: ["technology"],
education: ["bachelor", "master"],
description: "Protects systems from cyber threats and attacks."
},
{
name: "Mechanical Engineer",
skills: ["engineering"],
interests: ["technology"],
education: ["bachelor", "master"],
description: "Designs mechanical systems and solves engineering problems."
}
];

document.getElementById("submitBtn").addEventListener("click", recommendCareer);

function recommendCareer() {
const selectedEducation = document.getElementById("education").value;
const selectedSkills = Array.from(document.querySelectorAll(".skills input:checked")).map(i => i.value);
const selectedInterests = Array.from(document.querySelectorAll(".interests input:checked")).map(i => i.value);

let recommendations = careers.map(career => {
let eduMatch = career.education.includes(selectedEducation) ? 1 : 0;
let skillMatch = career.skills.filter(skill => selectedSkills.includes(skill)).length / career.skills.length;
let interestMatch = career.interests.filter(interest => selectedInterests.includes(interest)).length / career.interests.length;
let score = (eduMatch * 0.3) + (skillMatch * 0.5) + (interestMatch * 0.2);
return {...career, score};
});

recommendations = recommendations.filter(c => c.score > 0);
recommendations.sort((a,b) => b.score - a.score);

const resultDiv = document.getElementById("result");
resultDiv.innerHTML = "";

if(recommendations.length === 0) {
resultDiv.innerHTML = "<p>No matching careers found. Try selecting different skills or interests.</p>";
return;
}

recommendations.forEach(c => {
const card = document.createElement("div");
card.className = "career-card";
card.innerHTML = `       <h3>${c.name} - ${(c.score*100).toFixed(0)}% Match</h3>       <p>${c.description}</p>       <p><strong>Required Skills:</strong> ${c.skills.join(", ")}</p>       <p><strong>Interests:</strong> ${c.interests.join(", ")}</p>       <p><strong>Education:</strong> ${c.education.join(", ")}</p>
    `;
resultDiv.appendChild(card);
});
}
