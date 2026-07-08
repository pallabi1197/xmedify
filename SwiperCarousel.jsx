import { useEffect, useRef } from "react";

const slides = [
  {
    id: 1,
    bg: "#e8eaf6",
    tag: "Doctor Consultation",
    headline: "Get Rs 100 OFF",
    sub: "On Doctor Consultation",
    btnText: "GRAB NOW",
    btnColor: "#1a73e8",
    img: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=500&q=80",
    textColor: "#111",
    subColor: "#555",
  },
  {
    id: 2,
    bg: "#111",
    tag: "Limited Offer",
    headline: "FLAT 30% OFF",
    sub: "ON VIDEO CONSULTATION",
    code: "USE CODE : FIRST30",
    btnText: null,
    img: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=500&q=80",
    textColor: "#fff",
    subColor: "#1a9aff",
    dark: true,
  },
  {
    id: 3,
    bg: "#e3f2fd",
    tag: "Lab Tests",
    headline: "Book Lab Tests",
    sub: "At Home Sample Collection",
    btnText: "BOOK NOW",
    btnColor: "#0097a7",
    img: "https://images.unsplash.com/photo-1559757175-0eb30cd8c063?w=500&q=80",
    textColor: "#111",
    subColor: "#555",
  },
  {
    id: 4,
    bg: "#fce4ec",
    tag: "Mental Wellness",
    headline: "Talk to Therapist",
    sub: "First Session Free",
    btnText: "EXPLORE",
    btnColor: "#e91e63",
    img: "https://images.unsplash.com/photo-1527613426441-4da17471b66d?w=500&q=80",
    textColor: "#111",
    subColor: "#555",
  },
];

export default function SwiperCarousel() {
  const swiperRef = useRef(null);

  useEffect(() => {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "https://cdn.jsdelivr.net/npm/swiper@11/swiper-bundle.min.css";
    document.head.appendChild(link);

    const script = document.createElement("script");
    script.src = "https://cdn.jsdelivr.net/npm/swiper@11/swiper-bundle.min.js";
    script.onload = () => {
      new window.Swiper(swiperRef.current, {
        loop: true,
        speed: 600,
        autoplay: { delay: 3000, disableOnInteraction: false },
        grabCursor: true,
        centeredSlides: true,
        slidesPerView: "auto",
        spaceBetween: 20,
        pagination: { el: ".swiper-pagination", clickable: true },
      });
    };
    document.head.appendChild(script);

    return () => {
      try { document.head.removeChild(link); document.head.removeChild(script); } catch {}
    };
  }, []);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Nunito:wght@700;800;900&family=DM+Sans:wght@400;500&display=swap');

        * { box-sizing: border-box; margin: 0; padding: 0; }

        .root {
          background: #f5f7fa;
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 40px 0;
          font-family: 'DM Sans', sans-serif;
        }

        .swiper-outer {
          width: 100%;
          max-width: 960px;
        }

        .swiper {
          width: 100% !important;
          padding: 24px 0 48px !important;
          overflow: visible !important;
        }

        .swiper-slide {
          width: 320px !important;
          height: 180px !important;
          border-radius: 16px;
          overflow: hidden;
          display: flex;
          align-items: stretch;
          box-shadow: 0 4px 20px rgba(0,0,0,0.08);
          transition: transform 0.4s ease, box-shadow 0.4s ease, opacity 0.4s ease;
          opacity: 0.55;
          transform: scale(0.92);
          position: relative;
        }

        .swiper-slide-active {
          opacity: 1 !important;
          transform: scale(1) !important;
          box-shadow: 0 12px 40px rgba(0,0,0,0.18) !important;
          z-index: 2;
        }

        .swiper-slide-prev,
        .swiper-slide-next {
          opacity: 0.75 !important;
          transform: scale(0.95) !important;
        }

        /* Card layout */
        .card {
          display: flex;
          width: 100%;
          height: 100%;
          position: relative;
          overflow: hidden;
          border-radius: 16px;
        }

        .card-text {
          flex: 1;
          padding: 22px 20px;
          display: flex;
          flex-direction: column;
          justify-content: center;
          z-index: 1;
        }

        .card-tag {
          font-size: 0.65rem;
          letter-spacing: 1.5px;
          text-transform: uppercase;
          opacity: 0.5;
          margin-bottom: 6px;
        }

        .card-headline {
          font-family: 'Nunito', sans-serif;
          font-size: 1.35rem;
          font-weight: 900;
          line-height: 1.15;
          margin-bottom: 4px;
        }

        .card-sub {
          font-size: 0.78rem;
          margin-bottom: 14px;
        }

        .card-code {
          font-family: 'Nunito', sans-serif;
          font-size: 0.78rem;
          font-weight: 800;
          color: #1a9aff;
          letter-spacing: 0.5px;
          margin-bottom: 0;
        }

        .card-btn {
          display: inline-block;
          padding: 6px 16px;
          border-radius: 6px;
          font-size: 0.7rem;
          font-weight: 700;
          letter-spacing: 1px;
          color: #fff;
          border: none;
          cursor: pointer;
          width: fit-content;
          transition: opacity 0.2s;
        }

        .card-btn:hover { opacity: 0.85; }

        .card-img-wrap {
          width: 160px;
          flex-shrink: 0;
          position: relative;
          overflow: hidden;
        }

        .card-img-wrap img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: top center;
          transition: transform 0.5s ease;
        }

        .swiper-slide-active .card-img-wrap img {
          transform: scale(1.04);
        }

        /* Dark slide special styles */
        .dark-badge {
          display: inline-block;
          background: #1a9aff22;
          border: 1px solid #1a9aff55;
          color: #1a9aff;
          font-size: 0.6rem;
          letter-spacing: 2px;
          text-transform: uppercase;
          padding: 3px 10px;
          border-radius: 50px;
          margin-bottom: 8px;
          width: fit-content;
        }

        .brand {
          font-family: 'Nunito', sans-serif;
          font-size: 0.9rem;
          font-weight: 700;
          color: rgba(255,255,255,0.4);
          margin-top: 10px;
          letter-spacing: 1px;
        }

        /* Pagination */
        .swiper-pagination {
          bottom: 8px !important;
        }

        .swiper-pagination-bullet {
          width: 7px !important;
          height: 7px !important;
          background: #bbb !important;
          opacity: 1 !important;
          transition: all 0.3s !important;
        }

        .swiper-pagination-bullet-active {
          width: 22px !important;
          border-radius: 4px !important;
          background: #1a73e8 !important;
        }
      `}</style>

      <div className="root">
        <div className="swiper-outer">
          <div className="swiper" ref={swiperRef}>
            <div className="swiper-wrapper">
              {slides.map((slide) => (
                <div className="swiper-slide" key={slide.id}>
                  <div className="card" style={{ background: slide.bg }}>
                    <div className="card-text">
                      {slide.dark ? (
                        <>
                          <div className="dark-badge">Limited Offer</div>
                          <div className="card-headline" style={{ color: "#fff", fontSize: "1.6rem" }}>
                            FLAT 30% OFF
                          </div>
                          <div className="card-sub" style={{ color: "rgba(255,255,255,0.6)", fontSize: "0.72rem", letterSpacing: "1px", textTransform: "uppercase" }}>
                            On Video Consultation
                          </div>
                          <div className="card-code">USE CODE : FIRST30</div>
                          <div className="brand">zoutons</div>
                        </>
                      ) : (
                        <>
                          <div className="card-tag" style={{ color: slide.textColor }}>{slide.tag}</div>
                          <div className="card-headline" style={{ color: slide.textColor }}>{slide.headline}</div>
                          <div className="card-sub" style={{ color: slide.subColor }}>{slide.sub}</div>
                          {slide.btnText && (
                            <button className="card-btn" style={{ background: slide.btnColor }}>
                              {slide.btnText}
                            </button>
                          )}
                        </>
                      )}
                    </div>
                    <div className="card-img-wrap">
                      <img src={slide.img} alt={slide.headline} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="swiper-pagination" />
          </div>
        </div>
      </div>
    </>
  );
}
