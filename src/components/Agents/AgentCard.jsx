import './AgentCard.css';

export default function AgentCard({ agent }) {
  return (
    <article className="agent-card">
      <img src={agent.image} alt={agent.name} className="agent-card__photo" />
      <div className="agent-card__info">
        <h3>{agent.name}</h3>
        <p>
          <img src="/icons/call-icon.svg" alt="" width="20" height="20" />
          {agent.phone}
        </p>
      </div>
    </article>
  );
}
