import { About } from '@/components/About';
import { Budget } from '@/components/Budget';
import { Faq } from '@/components/Faq';
import { Guests } from '@/components/Guests';
import { Journal } from '@/components/Journal';
import { Teams } from '@/components/Teams';
import { WhyUs } from '@/components/WhyUs';
import { Hero } from '@/components/Hero';
import { Facts } from '@/components/Facts';
import { Lines } from '@/components/Lines';
import { BurnCake } from '@/components/BurnCake';
import { CakeRows } from '@/components/CakeRows';
import { Studio } from '@/components/Studio';
import { Occasions } from '@/components/Occasions';
import { Steps } from '@/components/Steps';
import { Feedback } from '@/components/Feedback';
import { Visit } from '@/components/Visit';

export default function Home() {
  return (
    <>
      <Hero />
      <Facts />
      <About />
      <Lines />
      <Budget />
      <BurnCake />
      <WhyUs bottom="[--edge:var(--color-butter)]" />
      <CakeRows />
      <Guests />
      <Studio />
      <Occasions />
      <Teams />
      <Steps />
      <Feedback />
      <Journal />
      <Faq />
      <Visit />
    </>
  );
}
