import React, { useState, useEffect, useRef } from "react";
import { useSearchParams } from "react-router-dom";

import CharacterCard from "./CharacterCard";
import Spinner from "./Spinner";
import ErrorBox from "./ErrorBox";

import { getCharacters } from "../services/characterService";
import "../styles/CharacterList.css";

const CharacterList = () => {
  const [characters, setCharacters] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get("q") || "";

  const debounceTimer = useRef(null);

  useEffect(() => {
    const fetchCharacters = async () => {
      try {
        setLoading(true);

        const data = await getCharacters(query);
        setCharacters(data.results || []);
        setError(null);

      } catch (err) {
        setError(err.message);
        setCharacters([]); 
      } finally {
        setLoading(false);
      }
    };

    if (debounceTimer.current) clearTimeout(debounceTimer.current);

    debounceTimer.current = setTimeout(() => {
      fetchCharacters();
    }, 300);

    return () => clearTimeout(debounceTimer.current);
  }, [query]);

  const handleSearch = (e) => {
    setSearchParams({ q: e.target.value });
  };

  return (
    <div className="character-list">
      <div className="search-bar">
        <input
          type="text"
          placeholder="Search by name..."
          value={query}
          onChange={handleSearch}
        />
      </div>

      {loading && <Spinner />}
      {error && <ErrorBox message={error} />}

      {!loading && !error && characters.length > 0 && (
        <ul>
          {characters.map((char) => (
            <CharacterCard key={char.id} character={char} />
          ))}
        </ul>
      )}

      {!loading && !error && characters.length === 0 && query && (
        <p>No characters found.</p>
      )}
    </div>
  );
};

export default CharacterList;
