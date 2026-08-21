import useStaggerReveal from '../../hooks/useStaggerReveal';

export default function AnimatedGrid({
  children,
  className = '',
  animation = 'fade-up',
  delay = 0,
}) {
  const ref = useStaggerReveal();

  return (
    <div
      ref={ref}
      className={`stagger-grid stagger-grid--${animation} ${className}`.trim()}
      style={{ '--reveal-delay': `${delay}ms` }}
    >
      {children}
    </div>
  );
}
