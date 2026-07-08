import { useNavigate } from "react-router-dom";
import HeroSection from "../components/HeroSection";
import SectionTitle from "../components/SectionTitle";
import ClimateCard from "../components/ClimateCard";
import AutoNextPage from "../components/AutoNextPage";
import { IconFlame, IconWave, IconLeaf } from "../components/icons";

function Home() {
  const navigate = useNavigate();

  return (
    <div className="page-fade">
      <HeroSection
        eyebrow="Climate Watch"
        title="Drastic Climate Changes"
        cta={
          <button className="btn-primary" onClick={() => navigate("/causes")}>
            Explore the Causes
            <span aria-hidden="true">&rarr;</span>
          </button>
        }
      >
        <p>
          The planet is warming faster than at any point in recorded history. Fossil fuels,
          deforestation, and pollution are shifting weather, oceans, and food supplies for
          everyone — and some places are feeling it sooner and harder than others.
        </p>
      </HeroSection>

      <section className="section container">
        <SectionTitle
          eyebrow="Start here"
          title="What you'll learn"
          description="Three ways to understand the climate crisis — where it comes from, what it changes, and what actually helps."
        />

        <div className="card-grid card-grid--3">
          <ClimateCard
            icon={<IconFlame />}
            title="Causes"
            description="How burning fossil fuels, deforestation, industry, and transportation are pushing global temperatures up."
            tone="neutral"
          />
          <ClimateCard
            icon={<IconWave />}
            title="Effects"
            description="Heatwaves, floods, droughts, rising seas, and strained food and water supplies — and who they hit hardest."
            tone="danger"
          />
          <ClimateCard
            icon={<IconLeaf />}
            title="Solutions"
            description="Renewable energy, reforestation, smarter transport, and everyday habits that genuinely move the needle."
            tone="hope"
          />
        </div>
      </section>

      <AutoNextPage currentLabel="Home" nextLabel="Causes" nextPath="/causes" />
    </div>
  );
}

export default Home;
