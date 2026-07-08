import SectionTitle from "../components/SectionTitle";
import ClimateCard from "../components/ClimateCard";
import AutoNextPage from "../components/AutoNextPage";
import { IconFlame, IconTree, IconFactory, IconCar } from "../components/icons";

function Causes() {
  return (
    <div className="page-fade">
      <header className="page-header page-header--clay">
        <span className="eyebrow">Where it starts</span>
        <h1>Main Causes of Climate Change</h1>
        <p>
          Most of today's warming traces back to a handful of human activities that release
          greenhouse gases faster than the planet can absorb them. Here are the four biggest
          contributors.
        </p>
      </header>

      <section className="section container">
        <SectionTitle eyebrow="The big four" title="What's driving it" />

        <div className="card-grid card-grid--2">
          <ClimateCard
            icon={<IconFlame />}
            title="Burning Fossil Fuels"
            description="Coal, oil, and natural gas power most of the world, but burning them releases carbon dioxide that traps heat in the atmosphere for decades."
          />
          <ClimateCard
            icon={<IconTree />}
            title="Deforestation"
            description="Forests absorb carbon dioxide as they grow. Clearing them for farmland or timber removes that absorption and often releases stored carbon back into the air."
          />
          <ClimateCard
            icon={<IconFactory />}
            title="Industrial Pollution"
            description="Manufacturing, cement production, and heavy industry release greenhouse gases and other pollutants as by-products of everyday production."
          />
          <ClimateCard
            icon={<IconCar />}
            title="Transportation Emissions"
            description="Cars, trucks, ships, and planes overwhelmingly run on fossil fuels, making transportation one of the fastest-growing sources of emissions."
          />
        </div>
      </section>

      <AutoNextPage currentLabel="Causes" nextLabel="Effects" nextPath="/effects" />
    </div>
  );
}

export default Causes;
