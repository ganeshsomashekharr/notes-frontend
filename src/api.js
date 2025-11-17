export const API_URL = "http://notes-api-lb-1126989742.us-east-2.elb.amazonaws.com";

export async function login(username, password) {
  const res = await fetch(`${API_URL}/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password }),
  });

  return res.json();
}

export async function signup(username, password) {
  const res = await fetch(
    "http://notes-api-lb-1126989742.us-east-2.elb.amazonaws.com/register",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ username, password }),
    }
  );

  const data = await res.json().catch(() => null);

  if (!res.ok) {
    console.error("Signup failed response:", data);
    throw new Error(data?.detail || "Signup failed!");
  }

  console.log("Signup success:", data);
  return data;
}


export async function getNotes(token) {
  const res = await fetch(`${API_URL}/notes`, {
    headers: { Authorization: `Bearer ${token}` },
  });

  return res.json();
}

export async function createNote(token, text) {
  const res = await fetch(`${API_URL}/notes`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ text }),
  });

  return res.json();
}
