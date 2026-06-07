// React Query hooks over the offline-safe api client.
import { useQuery } from "@tanstack/react-query";
import { api, publicSettings } from "./api";

export const useClasses = () => useQuery({ queryKey: ["classes"], queryFn: api.classes });
export const useTrainers = () => useQuery({ queryKey: ["trainers"], queryFn: api.trainers });
export const usePlans = () => useQuery({ queryKey: ["plans"], queryFn: api.plans });
export const useProducts = () => useQuery({ queryKey: ["products"], queryFn: api.products });
export const useTestimonials = () => useQuery({ queryKey: ["testimonials"], queryFn: api.testimonials });
export const useFacilities = () => useQuery({ queryKey: ["facilities"], queryFn: api.facilities });
export const useStats = () => useQuery({ queryKey: ["stats"], queryFn: api.stats });
export const usePublicSettings = () =>
  useQuery({ queryKey: ["public-settings"], queryFn: publicSettings, staleTime: 30_000 });
