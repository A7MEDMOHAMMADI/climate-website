import type { ReactNode } from "react";

type ClimateCardProps = {
  title: string;
  description: string;
  icon?: ReactNode;
  tone?: "neutral" | "danger" | "hope";
  stat?: string;
};

/**
 * A card used across Causes, Effects, Solutions, and Egypt Today pages.
 * `tone` lightly tints the card so Effects can read as serious/urgent
 * and Solutions can read as hopeful, without changing the layout.
 */
function ClimateCard({ title, description, icon, tone = "neutral", stat }: ClimateCardProps) {
  return (
    <article className={`climate-card climate-card--${tone}`}>
      {icon && <div className="card-icon">{icon}</div>}
      <h3>{title}</h3>
      <p>{description}</p>
      {stat && <span className="card-stat">{stat}</span>}
    </article>
  );
}

export default ClimateCard;
