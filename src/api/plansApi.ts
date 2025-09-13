import axios from "axios";

const BASE_URL = "http://localhost:5000/api/plans";

export interface PlanFilters {
  location?: string;
  tags?: string[];
  isActive?: boolean;
  page?: number;
  limit?: number;
}

export const fetchPlans = async (filters: PlanFilters) => {
  const params = {
    ...filters,
    tags: filters.tags?.join(","),
  };
  const response = await axios.get(BASE_URL, { params });
  return response.data;
};
