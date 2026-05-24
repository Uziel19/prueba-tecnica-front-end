import { Brand } from "./brand";

export interface BrandsResponse {
  Marcas: Brand[],
  Reg_entregados: number,
  Tot_reg_busqueda: number,
  Tot_Marcas: number

}
