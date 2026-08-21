import AnimatedGrid from '../common/AnimatedGrid';
import SectionHeader from '../common/SectionHeader';
import AgentCard from './AgentCard';
import { agents } from '../../data/agents';
import { sectionHeadings } from '../../data/sectionHeadings';
import './Agents.css';

export default function Agents() {
  return (
    <section className="agents">
      <SectionHeader heading={sectionHeadings.ourAgents} showNav={false} />
      <AnimatedGrid className="agents__grid" animation="fade-left">
        {agents.map((agent) => (
          <AgentCard key={agent.id} agent={agent} />
        ))}
      </AnimatedGrid>
    </section>
  );
}
