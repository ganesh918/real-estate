import SectionHeader from '../common/SectionHeader';
import AgentCard from './AgentCard';
import { agents } from '../../data/agents';
import { sectionHeadings } from '../../data/sectionHeadings';
import './Agents.css';

export default function Agents() {
  return (
    <section className="agents">
      <SectionHeader heading={sectionHeadings.ourAgents} showNav={false} />
      <div className="agents__grid">
        {agents.map((agent) => (
          <AgentCard key={agent.id} agent={agent} />
        ))}
      </div>
    </section>
  );
}
