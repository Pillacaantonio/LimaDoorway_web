import { Component } from '@angular/core';
import { Reveal } from './shared/motion/reveal';
import { Header } from './layout/header/header';
import { Hero } from './sections/hero/hero';
import { Stats } from './sections/stats/stats';
import { Pillars } from './sections/pillars/pillars';
import { Services } from './sections/services/services';
import { Steps } from './sections/steps/steps';
import { Sectors } from './sections/sectors/sectors-grid';
import { Markets } from './sections/markets/markets';
import { Plans } from './sections/plans/plans';
import { Commitments } from './sections/commitments/commitments';
import { Contact } from './sections/contact/contact';
import { Footer } from './layout/footer/footer';
import { Floating } from './layout/floating/floating';
@Component({
  selector: 'app-root',
  imports: [
    Reveal,
    Header,
    Hero,
    Stats,
    Pillars,
    Services,
    Steps,
    Sectors,
    Markets,
    Plans,
    Commitments,
    Contact,
    Footer,
    Floating,
  ],
  templateUrl: './app.html',
})
export class App {}
