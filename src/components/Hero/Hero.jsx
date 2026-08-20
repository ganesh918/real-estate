import Header from '../Header/Header';
import './Hero.css';

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero__left" />
      <div className="hero__image">
        <img src="/images/hero-bg.png" alt="Luxury home exterior" />
      </div>

      <Header />

      <div className="hero__slider">
        <img src="/icons/arrow-up.svg" alt="" className="hero__slider-arrow hero__slider-arrow--top" />
        <div className="hero__slider-line hero__slider-line--top" />
        <span className="hero__slider-count">1 / 5</span>
        <div className="hero__slider-line hero__slider-line--bottom" />
        <img src="/icons/arrow-up.svg" alt="" className="hero__slider-arrow hero__slider-arrow--bottom" />
      </div>

      <div className="hero__content">
        <img
          src="/images/signature-homes-text.svg"
          alt="Signature Homes"
          className="hero__signature"
          width={338}
          height={116}
          draggable={false}
        />
        <img
          src="/images/hero-headline-text.svg"
          alt="All homes are for a lifetime. This one is once in a lifetime."
          className="hero__headline"
          width={726}
          height={150}
          draggable={false}
        />
      </div>
    </section>
  );
}
