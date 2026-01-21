export type SupplierRate = {
    name: string;
    rate: number | null;
};

export type TableRow = {
    itemCode : string;
    material : string;
    quantity : number ;
    estimatedRate : number;
    suppliers: SupplierRate[];
}