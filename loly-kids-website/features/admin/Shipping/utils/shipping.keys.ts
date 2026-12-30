export const adminShippingKeys = {
  all: ['admin', 'shipping'] as const,
  governorates: () => ['admin', 'shipping', 'governorates'] as const,
};
