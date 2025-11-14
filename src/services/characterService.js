const API_BASE = "https://rickandmortyapi.com/api/character";

export const getCharacters = async (name = "") => {
  const res = await fetch(`${API_BASE}/?name=${name}`);
  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.error || "Failed to fetch characters");
  }

  return data;
};

export const getCharacterById = async (id) => {
  const res = await fetch(`${API_BASE}/${id}`);
  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.error || "Character not found");
  }

  return data;
};
