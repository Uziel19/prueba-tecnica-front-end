import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { GettingStarted } from '../../components/getting-started/getting-started';
import { InstantCoupons } from '../../components/instant-coupons/instant-coupons';
import { CashbackExperiences } from '../../components/cashback-experiences/cashback-experiences';
import { Footer } from '../../components/footer/footer';


@Component({
  selector: 'app-landing-page',
  imports: [GettingStarted, InstantCoupons, CashbackExperiences, Footer],
  templateUrl: './landing-page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,

})
export class LandingPage {



}
