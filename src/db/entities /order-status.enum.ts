export enum OrderStatus {
    CREATED = 'created',
    ASSEMBLY = 'assembly',
    DELIVERED = 'delivered',
    RECEIVED = 'received',
    RETURNED = 'returned',
    CANCELLED = 'cancelled',
}

export const transitions : Record<OrderStatus, OrderStatus[]> = {
    [OrderStatus.CREATED]:[OrderStatus.ASSEMBLY,OrderStatus.CANCELLED],
    [OrderStatus.ASSEMBLY]:[OrderStatus.DELIVERED,OrderStatus.CANCELLED],
    [OrderStatus.DELIVERED]:[OrderStatus.RECEIVED,OrderStatus.CANCELLED],
    [OrderStatus.RECEIVED]:[OrderStatus.CANCELLED,OrderStatus.RETURNED],
    [OrderStatus.RETURNED]:[],
    [OrderStatus.CANCELLED]:[]
}