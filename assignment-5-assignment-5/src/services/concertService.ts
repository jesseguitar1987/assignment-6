const API_URL = import.meta.env.VITE_API_URL;

export interface Concert {
  _id?: string;
  title: string;
  city: string;
  venue?: string;
}

// READ ALL
export async function listConcerts() {
  const response = await fetch(`${API_URL}/concerts`);
  return response.json();
}

// READ ONE
export async function getConcert(id: string) {
  const response = await fetch(`${API_URL}/concerts/${id}`);
  return response.json();
}

// CREATE
export async function createConcert(concert: Concert) {
  const response = await fetch(`${API_URL}/concerts`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(concert)
  });

  return response.json();
}

// UPDATE
export async function updateConcert(id: string, concert: Concert) {
  const response = await fetch(`${API_URL}/concerts/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(concert)
  });

  return response.json();
}

// DELETE
export async function deleteConcert(id: string) {
  await fetch(`${API_URL}/concerts/${id}`, {
    method: "DELETE"
  });
}