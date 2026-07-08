import SectionTitle from "../components/SectionTitle";
import ClimateCard from "../components/ClimateCard";
import AutoNextPage from "../components/AutoNextPage";
import { IconSun, IconWave, IconCrack, IconCoast, IconWheat } from "../components/icons";

function Effects() {
  return (
    <div className="page-fade">
      <header className="page-header page-header--danger">
        <span className="eyebrow">The consequences</span>
        <h1>Effects of Drastic Climate Change</h1>
        <p>
          A warmer planet doesn't change conditions gently. It intensifies extremes — hotter
          heat, heavier rain, longer dry spells — and puts pressure on the systems people
          depend on every day.
        </p>
      </header>

      <section className="section container">
        <SectionTitle eyebrow="Five warning signs" title="What's already happening" />

        <div className="card-grid card-grid--3">
          <ClimateCard
            tone="danger"
            icon={<IconSun />}
            title="Heatwaves"
            description="Longer, more intense heat events strain power grids and put children, older adults, and outdoor workers at serious risk."
          />
          <ClimateCard
            tone="danger"
            icon={<IconWave />}
            title="Floods"
            description="Heavier rainfall and stronger storms overwhelm drainage systems, damaging homes, roads, and farmland."
          />
          <ClimateCard
            tone="danger"
            icon={<IconCrack />}
            title="Droughts"
            description="Extended dry periods deplete reservoirs and groundwater, making farming and daily water use harder."
          />
          <ClimateCard
            tone="danger"
            icon={<IconCoast />}
            title="Rising Sea Levels"
            description="Melting ice sheets and warming oceans push water higher, eroding coastlines and threatening low-lying cities."
          />
          <ClimateCard
            tone="danger"
            icon={<IconWheat />}
            title="Food & Water Problems"
            description="Shifting rainfall and rising temperatures reduce crop yields and strain the water supplies farming depends on."
          />
        </div>
      </section>

      <AutoNextPage currentLabel="Effects" nextLabel="Solutions" nextPath="/solutions" />
    </div>
  );
}

export default Effects;
