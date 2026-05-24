import { HttpClient } from '@angular/common/http';
import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { PromotionsApi } from '../../services/promotions-api';
import { rxResource } from '@angular/core/rxjs-interop';
import { tap } from 'rxjs';
import { Brand } from '../../interfaces/brand';


@Component({
  selector: 'lp-cashback-experiences',
  imports: [],
  templateUrl: './cashback-experiences.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CashbackExperiences {


  public promotionsApi = inject(PromotionsApi);

  public brandsCashback = signal<Brand[]>([]);

    brandsCashbackResource = rxResource({
    stream: () =>
      this.promotionsApi.getBrands("9", "asc", 4).pipe(
        tap((response) => {
          this.brandsCashback.set(response.Marcas);
        })
      )
  });


}
