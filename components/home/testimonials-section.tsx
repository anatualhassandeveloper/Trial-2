"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { FadeIn } from "@/components/motion/fade-in";
import { TESTIMONIALS } from "@/lib/constants";

export function TestimonialsSection() {
  const [current, setCurrent] = useState(0);

  const next = () => setCurrent((c) => (c + 1) % TESTIMONIALS.length);
  const prev = () =>
    setCurrent((c) => (c - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);

  const testimonial = TESTIMONIALS[current];

  return (
    <section className="section-padding bg-white">
      <div className="container-narrow">
        <FadeIn className="text-center">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-gold-600">
            Client Stories
          </p>
          <h2 className="mt-2 font-serif text-4xl font-semibold text-charcoal-900">
            What Our Clients Say
          </h2>
        </FadeIn>

        <div className="relative mt-12">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.4 }}
              className="text-center"
            >
              <Quote className="mx-auto h-10 w-10 text-gold-400" />
              <blockquote className="mt-6 font-serif text-2xl font-medium leading-relaxed text-charcoal-800 lg:text-3xl">
                &ldquo;{testimonial.content}&rdquo;
              </blockquote>
              <div className="mt-8">
                <p className="font-medium text-charcoal-900">{testimonial.name}</p>
                <p className="mt-1 text-sm text-neutral-400">
                  {testimonial.role} · {testimonial.location}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="mt-10 flex items-center justify-center gap-4">
            <button
              onClick={prev}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-neutral-200 text-charcoal-600 transition-colors hover:border-charcoal-900 hover:text-charcoal-900"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <div className="flex gap-2">
              {TESTIMONIALS.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`h-2 rounded-full transition-all ${
                    i === current ? "w-8 bg-gold-500" : "w-2 bg-neutral-200"
                  }`}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>
            <button
              onClick={next}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-neutral-200 text-charcoal-600 transition-colors hover:border-charcoal-900 hover:text-charcoal-900"
              aria-label="Next testimonial"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
