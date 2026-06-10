export interface Asset {
  id?: number;
  folio?: string;
  serialNumber: string;
  model: string;
  purchaseValue: number;
  status: string;
  categoryId: number;
}