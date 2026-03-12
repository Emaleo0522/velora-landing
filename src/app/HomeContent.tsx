'use client';

import { Hero } from '@/components/sections/Hero';
import { Categories } from '@/components/sections/Categories';
import { FeaturedProducts } from '@/components/sections/FeaturedProducts';
import { Features } from '@/components/sections/Features';
import { Testimonials } from '@/components/sections/Testimonials';
import { Newsletter } from '@/components/sections/Newsletter';
import { FAQ } from '@/components/sections/FAQ';
import { AnimatedSection } from '@/components/ui/AnimatedSection';

export function HomeContent() {
  return (
    <>
      <Hero />
      <AnimatedSection>
        <Categories />
      </AnimatedSection>
      <AnimatedSection delay={100}>
        <FeaturedProducts />
      </AnimatedSection>
      <AnimatedSection delay={50}>
        <Features />
      </AnimatedSection>
      <AnimatedSection delay={100}>
        <Testimonials />
      </AnimatedSection>
      <AnimatedSection delay={50}>
        <FAQ />
      </AnimatedSection>
      <AnimatedSection delay={50}>
        <Newsletter />
      </AnimatedSection>
    </>
  );
}
