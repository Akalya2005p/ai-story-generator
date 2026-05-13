import { useEffect, useState } from "react";

function StoryOutput({
  story,
  displayedStory,
  loading,
  image,
}) {
  const [voices, setVoices] = useState([]);

  const [selectedVoice, setSelectedVoice] =
    useState("");

  const [speed, setSpeed] = useState(1);

  useEffect(() => {
    const loadVoices = () => {
      const allVoices =
        window.speechSynthesis.getVoices();

      setVoices(allVoices);

      if (allVoices.length > 0) {
        setSelectedVoice(allVoices[0].name);
      }
    };

    loadVoices();

    window.speechSynthesis.onvoiceschanged =
      loadVoices;
  }, []);

  const speakStory = () => {
    window.speechSynthesis.cancel();

    const speech =
      new SpeechSynthesisUtterance(story);

    const voice = voices.find(
      (v) => v.name === selectedVoice
    );

    if (voice) {
      speech.voice = voice;
    }

    speech.rate = speed;

    window.speechSynthesis.speak(speech);
  };

  const pauseStory = () => {
    window.speechSynthesis.pause();
  };

  const resumeStory = () => {
    window.speechSynthesis.resume();
  };

  const stopStory = () => {
    window.speechSynthesis.cancel();
  };

  return (
    <div className="story-output-container">
      {loading ? (
        <div className="loading-container">
          <div className="loader"></div>

          <p>
            ✨ AI is crafting your story...
          </p>
        </div>
      ) : story ? (
        <div className="story-output-card">

         
          <h2>Generated Story</h2>

          {/* VOICE CONTROLS */}

          <div className="voice-controls">

            <select
              value={selectedVoice}
              onChange={(e) =>
                setSelectedVoice(
                  e.target.value
                )
              }
            >
              {voices.map((voice) => (
                <option
                  key={voice.name}
                  value={voice.name}
                >
                  {voice.name}
                </option>
              ))}
            </select>

            <div className="speed-control">
              <label>Speed</label>

              <input
                type="range"
                min="0.5"
                max="2"
                step="0.1"
                value={speed}
                onChange={(e) =>
                  setSpeed(e.target.value)
                }
              />
            </div>

            <div className="voice-buttons">

              <button onClick={speakStory}>
                ▶ Listen
              </button>

              <button onClick={pauseStory}>
                ⏸ Pause
              </button>

              <button onClick={resumeStory}>
                ▶ Resume
              </button>

              <button onClick={stopStory}>
                ⏹ Stop
              </button>

            </div>
          </div>

          {/* STORY */}

          <div className="story-text">
            {displayedStory}
          </div>

        </div>
      ) : (
        <div className="empty-state">
          <h2>
            ✨ Your magical story awaits
          </h2>

          <p>
            Fill the form and generate
            cinematic AI stories.
          </p>
        </div>
      )}
    </div>
  );
}

export default StoryOutput;