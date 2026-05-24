import { ChangeDetectionStrategy, Component, HostListener, inject, signal } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { PromotionsApi } from '../../services/promotions-api';
import { Category } from '../../interfaces/category';
import { tap } from 'rxjs';
import { Brand } from '../../interfaces/brand';


@Component({
  selector: 'lp-instant-coupons',
  imports: [],
  templateUrl: './instant-coupons.html',
  changeDetection: ChangeDetectionStrategy.OnPush,

})
export class InstantCoupons {

  promotionsApi = inject(PromotionsApi);
  categories = signal<Category[]>([])
  brands = signal<Brand[]>([]);


  typeOrden = signal<string>('');
  idCategory = signal<string>("2");

  isDisignGrid = signal<boolean>(true);


  promotionsResource = rxResource({
    stream: () =>
      this.promotionsApi.getCategories().pipe(
        tap((response) => {
          this.categories.set(response.Categorias);
        })
      )
  });


  brandsResource = rxResource({
    params: () => ({typeOrden:this.typeOrden(),
      idCategory: this.idCategory() }),
    stream: ({params}) =>
      this.promotionsApi.getBrands(params.idCategory, params.typeOrden).pipe(
        tap((response) => {
          this.brands.set(response.Marcas);
        })
      )
  });

@HostListener('window:resize')
onResize() {

  if((window.innerWidth < 768) && !this.isDisignGrid()){

    this.isDisignGrid.set(true);

  }
}




}
