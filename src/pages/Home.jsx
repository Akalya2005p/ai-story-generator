import "../styles/home.css";

import { useState, useEffect} from "react";

import { generateStory } from "../services/ai";

import StoryForm from "../components/StoryForm";

import StoryOutput from "../components/StoryOutput";

function Home() {
  const [genre, setGenre] =
    useState("Fantasy");

  const [mood, setMood] =
    useState("Emotional");

  const [characters, setCharacters] =
    useState("");



  const [loading, setLoading] =
    useState(false);
  const [language, setLanguage] = useState("English");
  const [story, setStory] = useState("");
  const [image, setImage] = useState("");
  const [displayedStory, setDisplayedStory] = useState("");

  
  
  useEffect(() => {
  if (!story) return;

  let index = 0;

  setDisplayedStory("");

  const interval = setInterval(() => {
    setDisplayedStory((prev) => {
      return prev + story[index];
    });

    index++;

    if (index >= story.length) {
      clearInterval(interval);
    }
  }, 15);

  return () => clearInterval(interval);
}, [story]);
  
  
  
  
  
  
  
  
  
  const handleGenerate = async () => {
    if (!characters) return;

    setLoading(true);

    const response = await generateStory(
      genre,
      mood,
      characters,
       language
    );

    setStory(response);
    const imagePrompt = `
${genre},
${mood},
${characters},
cinematic lighting,
high quality,
fantasy art,
4k
`;

//const imageUrl =`https://pollinations.ai/p/${encodeURIComponent(imagePrompt)}`;
//const imageUrl ="https://images.unsplash.com/photo-1518562180175-34a163b1a9a6?q=80&w=1200&auto=format&fit=crop";
//const imageUrl = `https://image.pollinations.ai/prompt/${encodeURIComponent(imagePrompt)}?width=1024&height=1024&seed=${Date.now()}`;


const imageUrl =`https://image.pollinations.ai/prompt/${encodeURIComponent(imagePrompt)}?nologo=true&seed=${Date.now()}`;
//const imageUrl =`https://image.pollinations.ai/prompt/${encodeURIComponent(imagePrompt)}?nologo=true`;
setImage(imageUrl);
  

    setLoading(false);
  };

  return (
    <section className="home">
      <div className="purple-glow"></div>

      <div className="blue-glow"></div>

      <div className="main-layout">
        {/* LEFT PANEL */}

        <div className="left-panel">
          <p className="tag">
            ✨ GENERATIVE AI STORY EXPERIENCE
          </p>

          <h1>
            Create Magical Stories
            <br />
            With{" "}
            <span>
              Artificial Intelligence
            </span>
          </h1>

          <p className="description">
            Choose genre, mood, and
            characters — let AI generate
            cinematic worlds and emotional
            stories.
          </p>

          <div className="stats">
            <div>
              <h2>10K+</h2>

              <p>Stories Generated</p>
            </div>

            <div>
              <h2>50+</h2>

              <p>Genres</p>
            </div>

            <div>
              <h2>AI</h2>

              <p>Powered</p>
            </div>
          </div>

          <StoryForm
            genre={genre}
            setGenre={setGenre}
            mood={mood}
            setMood={setMood}
             language={language}
  setLanguage={setLanguage}
            characters={characters}
            setCharacters={setCharacters}
            handleGenerate={
              handleGenerate
            }
            loading={loading}
          />
        </div>

        {/* RIGHT PANEL */}

        <div className="right-panel">
          <StoryOutput
            story={story}
             displayedStory={displayedStory}
             loading={loading}
              image={image}
          />
        </div>
      </div>
    </section>
  );
}

export default Home;