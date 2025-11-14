import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Spinner from "../components/Spinner";
import ErrorBox from "../components/ErrorBox";
import { getCharacterById } from "../services/characterService";
import "../styles/CharacterDetails.css";

const CharacterDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [character, setCharacter] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCharacter = async () => {
      try {
        setLoading(true);
        const data = await getCharacterById(id);
        setCharacter(data);
        setError(null);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchCharacter();
  }, [id]);

  if (loading) return <Spinner />;
  if (error) return <ErrorBox message={error} />;
  if (!character) return <p>Character not found</p>;

  return (
    <div className="character-details-card">
      <button className="back-btn" onClick={() => navigate(-1)}>← Back</button>
      <div className="header">
        <img src={character.image} alt={`${character.name} portrait`} />
        <h2>{character.name}</h2>
      </div>
      <div className="details-grid">
        <div className="detail"><span>Status:</span> {character.status}</div>
        <div className="detail"><span>Species:</span> {character.species}</div>
        <div className="detail"><span>Gender:</span> {character.gender}</div>
        <div className="detail"><span>Origin:</span> {character.origin.name}</div>
        <div className="detail"><span>Location:</span> {character.location.name}</div>
        <div className="detail"><span>Type:</span> {character.type || "N/A"}</div>
        <div className="detail"><span>Episodes:</span> {character.episode.length}</div>
      </div>
    </div>
  );
};

export default CharacterDetails;
