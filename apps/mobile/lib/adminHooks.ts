// React Query hooks for the admin console (live API reads + setting writes).
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { adminApi, type AppSettings } from "./api";

export const useAdminStats = () => useQuery({ queryKey: ["admin", "stats"], queryFn: adminApi.stats });
export const useAdminSettings = () => useQuery({ queryKey: ["admin", "settings"], queryFn: adminApi.settings });
export const useAdminMembers = () => useQuery({ queryKey: ["admin", "members"], queryFn: adminApi.members });
export const useAdminBookings = () => useQuery({ queryKey: ["admin", "bookings"], queryFn: adminApi.bookings });
export const useRevenueSeries = () => useQuery({ queryKey: ["admin", "revenue"], queryFn: adminApi.revenueSeries });

export function useUpdateSettings() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (patch: Partial<AppSettings>) => adminApi.updateSettings(patch),
    onSuccess: (data) => {
      qc.setQueryData(["admin", "settings"], data);
      qc.invalidateQueries({ queryKey: ["public-settings"] });
    },
  });
}
