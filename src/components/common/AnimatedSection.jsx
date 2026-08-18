import useScrollReveal from '../../hooks/useScrollReveal';

export default function AnimatedSection({
  children,
  className = '',
  animation = 'fade-up',
  delay = 0,
  as: Tag = 'div',
}) {
  const ref = useScrollReveal();

  return (
    <Tag
      ref={ref}
      className={`reveal reveal--${animation} ${className}`.trim()}
      style={{ '--reveal-delay': `${delay}ms` }}
    >
      {children}
    </Tag>
  );
}
