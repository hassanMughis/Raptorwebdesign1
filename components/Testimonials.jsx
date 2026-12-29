"use client";

import { useRef } from "react";
import reviews from "../data/reviews.json";
import "./Testimonials.css";

export default function Testimonials() {
  const track = useRef(null);

  function move(direction) {
    const list = track.current;
    const step = list.children[1].offsetLeft - list.children[0].offsetLeft;
    const end = list.scrollWidth - list.clientWidth;
    let left = (Math.round(list.scrollLeft / step) + direction) * step;
    if (direction > 0 && list.scrollLeft >= end - 1) left = 0;
    if (direction < 0 && list.scrollLeft <= 1) left = end;
    list.scrollTo({ left });
  }

  return (
    <section
      id="reviews"
      className="our-testimonial"
      aria-labelledby="reviews-title"
    >
      <div className="container">
        <div className="reviews-header">
          <div>
            <h6 className="subhead">Testimonials</h6>
            <h2 className="heading" id="reviews-title">
              What Our Customers Have to Say
            </h2>
            <p className="reviews-notice" id="reviews-notice">
              Sample testimonials &bull; Fictional attributions &bull; For
              mockups only
            </p>
          </div>
          <div className="reviews-controls">
            {[-1, 1].map((direction) => (
              <button
                key={direction}
                type="button"
                aria-controls="review-list"
                aria-label={direction < 0 ? "Previous review" : "Next review"}
                onClick={() => move(direction)}
              >
                <i
                  aria-hidden="true"
                  className={
                    direction < 0
                      ? "fa-solid fa-arrow-left"
                      : "fa-solid fa-arrow-right"
                  }
                />
              </button>
            ))}
          </div>
        </div>
        <div
          className="reviews-track"
          id="review-list"
          ref={track}
          tabIndex={0}
          role="group"
          aria-label="Sample testimonials"
          aria-describedby="reviews-notice"
        >
          {reviews.map(({ author, service, text }) => (
            <article key={service} className="info-test">
              <i className="fa-solid fa-quote-right" aria-hidden="true" />
              <h3>{service}</h3>
              <p>{text}</p>
              <h4>{author}</h4>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
