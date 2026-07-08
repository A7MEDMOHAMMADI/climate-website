import SectionTitle from "../components/SectionTitle";
import ClimateCard from "../components/ClimateCard";
import AutoNextPage from "../components/AutoNextPage";
import { IconBolt, IconTree, IconRecycle, IconBus, IconWind } from "../components/icons";

function Solutions() {
  return (
    <div className="page-fade">
      <header className="page-header page-header--hope">
        <span className="eyebrow">The good news</span>
        <h1>Solutions to Climate Change</h1>
        <p>
          None of this is out of reach. Clean energy is now the cheapest power source in most
          of the world, and small daily habits add up when millions of people adopt them
          together. Progress is already underway.
        </p>
      </header>

      <section className="section container">
        <SectionTitle eyebrow="Five ways forward" title="What actually helps" />

        <div className="card-grid card-grid--3">
          <ClimateCard
            tone="hope"
            icon={<IconBolt />}
            title="Renewable Energy"
            description="Solar, wind, and hydro power now generate electricity without releasing greenhouse gases, replacing coal and gas plants worldwide."
          />
          <ClimateCard
            tone="hope"
            icon={<IconTree />}
            title="Planting Trees"
            description="Restoring forests pulls carbon dioxide out of the atmosphere while protecting soil, water, and wildlife habitats."
          />
          <ClimateCard
            tone="hope"
            icon={<IconRecycle />}
            title="Reducing Waste"
            description="Recycling, repairing, and buying less cuts down the emissions created by manufacturing and landfill decomposition."
          />
          <ClimateCard
            tone="hope"
            icon={<IconBus />}
            title="Public Transportation"
            description="Buses, trains, cycling, and walking move more people using far less fuel per person than individual car trips."
          />
          <ClimateCard
            tone="hope"
            icon={<IconWind />}
            title="Saving Electricity"
            description="Efficient appliances, LED lighting, and mindful energy use lower demand on power grids that still rely on fossil fuels."
          />
        </div>
      </section>

      <AutoNextPage currentLabel="Solutions" nextLabel="Egypt Today" nextPath="/egypt-today" />
    </div>
  );
}

export default Solutions;
