function StoryForm({
  genre,
  setGenre,

  mood,
  setMood,

  language,
  setLanguage,

  characters,
  setCharacters,

  handleGenerate,
  loading,
}) {
  return (
    <div className="story-form-card">
      <h2>✨ Generate Your Story</h2>

      {/* Genre */}

      <label>Genre</label>

      <select
        value={genre}
        onChange={(e) => setGenre(e.target.value)}
      >
        <option>Fantasy</option>
        <option>Sci-Fi</option>
        <option>Horror</option>
        <option>Adventure</option>
      </select>

      {/* Mood */}

      <label>Mood</label>

      <select
        value={mood}
        onChange={(e) => setMood(e.target.value)}
      >
        <option>Emotional</option>
        <option>Dark</option>
        <option>Funny</option>
        <option>Epic</option>
      </select>

      {/* Language */}

      <label>Language</label>

      <select
        value={language}
        onChange={(e) =>
          setLanguage(e.target.value)
        }
      >
        <option>English</option>
        <option>Tamil</option>
        <option>Hindi</option>
        <option>Japanese</option>
      </select>

      {/* Characters */}

      <label>Characters</label>

      <input
        type="text"
        placeholder="A lonely girl and a dragon"
        value={characters}
        onChange={(e) =>
          setCharacters(e.target.value)
        }
      />

      {/* Button */}

      <button
        onClick={handleGenerate}
        disabled={loading}
      >
        {loading
          ? "Generating..."
          : "Generate Story"}
      </button>
    </div>
  );
}

export default StoryForm;