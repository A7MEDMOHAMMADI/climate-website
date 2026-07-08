import SectionTitle from "../components/SectionTitle";
import ClimateCard from "../components/ClimateCard";
import AutoNextPage from "../components/AutoNextPage";
import { IconCoast, IconWheat, IconReef, IconSun, IconCrack, IconPyramid } from "../components/icons";

function EgyptToday() {
  return (
    <div className="page-fade">
      <header className="page-header page-header--egypt">
        <span className="eyebrow">Egypt Today</span>
        <h1>Climate Change in Egypt</h1>
        <p>
          Egypt is among the countries most exposed to climate change worldwide, despite
          contributing only a tiny share of global greenhouse gas emissions. That gap — a small
          role in causing the problem, but a large share of its consequences — is why climate
          adaptation has become an urgent national priority.
        </p>
      </header>

      <section className="section container">
        <SectionTitle
          eyebrow="Five signs to know"
          title="How climate change shows up in Egypt"
          description="From the coast to the Red Sea to daily life, these are the clearest signals that the climate is shifting."
        />

        <div className="card-grid card-grid--3">
          <ClimateCard
            tone="danger"
            icon={<IconCoast />}
            title="Coastal Erosion & Rising Seas"
            description="Egypt's northern coast, especially the Nile Delta, faces a growing threat from rising sea levels — endangering farmland and homes in Kafr El Sheikh, Beheira, Port Said, Dakahlia, and Damietta."
          />
          <ClimateCard
            tone="danger"
            icon={<IconWheat />}
            title="Food Security & Crops"
            description="Rising temperatures and shrinking water resources are expected to significantly reduce yields of staple crops like wheat, rice, and soybeans."
          />
          <ClimateCard
            tone="danger"
            icon={<IconReef />}
            title="Red Sea Coral & Biodiversity"
            description="Warmer, more acidic seawater is degrading Red Sea coral reefs. A survey of divers found most reported a noticeable decline in reef conditions compared to previous years."
          />
          <ClimateCard
            tone="danger"
            icon={<IconSun />}
            title="Public Health"
            description="Higher temperatures favor disease-carrying insects that spread illnesses like malaria and dengue, while raising heat-stress risks for children and the elderly and worsening air pollution."
          />
          <ClimateCard
            tone="danger"
            icon={<IconCrack />}
            title="Soil & Agricultural Land"
            description="Field reports point to rising groundwater in some areas, soil degradation, land subsidence, flooding that erodes farmland, strong winds that damage crops, and new agricultural pests."
          />
        </div>
      </section>

      <section className="section container egypt-adapt">
        <SectionTitle
          eyebrow="What's being done"
          title="Egypt's adaptation efforts"
          description="National programs are already underway to protect coastlines, farmland, and communities."
        />

        <div className="adapt-grid">
          <div className="adapt-card">
            <IconPyramid size={32} />
            <h3>Protecting the Nile Delta & North Coast</h3>
            <p>
              The Ministry of Water Resources and Irrigation, together with the UN Development
              Programme, is running a project to strengthen climate adaptation along roughly 69
              kilometers of coastline across five key governorates.
            </p>
          </div>

          <div className="adapt-card">
            <IconPyramid size={32} />
            <h3>Fourth National Communication on Climate Change</h3>
            <p>
              The Ministry of Local Development and Environment recently submitted Egypt's
              Fourth National Communication to the UN Framework Convention on Climate Change,
              including a full greenhouse gas inventory and an analysis of emission-reduction
              and adaptation options.
            </p>
          </div>

          <div className="adapt-card">
            <IconPyramid size={32} />
            <h3>Improving Environmental Rankings</h3>
            <p>
              Egypt's environmental performance indicators have shown notable improvement on
              climate-related rankings in recent years, reflecting ongoing government efforts —
              though major challenges remain.
            </p>
          </div>
        </div>
      </section>

      <section className="section container egypt-closing">
        <div className="closing-panel">
          <h3>Why it matters</h3>
          <p>
            Climate change is a serious challenge for Egypt, touching food security, water
            resources, public health, and the livelihoods of millions. Facing it will take
            combined national and international action — especially technical and financial
            support for developing countries confronting a crisis they did little to cause.
          </p>
        </div>
      </section>

      <AutoNextPage currentLabel="Egypt Today" nextLabel="Home" nextPath="/" />
    </div>
  );
}

export default EgyptToday;
