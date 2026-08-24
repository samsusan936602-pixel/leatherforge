import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Address } from '@/lib/types';

interface AddressState {
  addresses: Address[];
  addAddress: (data: Omit<Address, 'id'>) => string;
  updateAddress: (id: string, data: Partial<Address>) => void;
  deleteAddress: (id: string) => void;
  setDefault: (id: string) => void;
  getDefault: () => Address | undefined;
}

export const useAddressStore = create<AddressState>()(
  persist(
    (set, get) => ({
      addresses: [],
      addAddress: (data) => {
        const id = 'addr-' + Date.now().toString().slice(-6);
        const isFirst = get().addresses.length === 0;
        const address: Address = {
          ...data,
          id,
          isDefault: isFirst || data.isDefault,
        };
        // If new address is default, unset others
        let addresses = get().addresses;
        if (data.isDefault) {
          addresses = addresses.map((a) => ({ ...a, isDefault: false }));
        }
        set({ addresses: [...addresses, address] });
        return id;
      },
      updateAddress: (id, data) =>
        set({
          addresses: get().addresses.map((a) =>
            a.id === id ? { ...a, ...data } : a
          ),
        }),
      deleteAddress: (id) =>
        set({
          addresses: get().addresses.filter((a) => a.id !== id),
        }),
      setDefault: (id) =>
        set({
          addresses: get().addresses.map((a) => ({
            ...a,
            isDefault: a.id === id,
          })),
        }),
      getDefault: () => get().addresses.find((a) => a.isDefault),
    }),
    { name: 'lf_addresses' }
  )
);
