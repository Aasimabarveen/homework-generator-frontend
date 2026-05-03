const BASE_URL = "https://solid-space-rotary-phone-qjr76pwrw4x2x5xj-8080.app.github.dev/api";

export async function getClasses() {
  const res = await fetch(`${BASE_URL}/classes`);
  return res.json();
}

export async function getStudentsByClass(className) {
  const res = await fetch(`${BASE_URL}/classes/${className}/students`);
 const data = await res.json(); 

  console.log(data);

  return data;
}

export async function generateHomework(payload) {
  const res = await fetch(`${BASE_URL}/generate`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(payload)
  });

  return res.text(); // assuming backend returns string message
}