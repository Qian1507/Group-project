import { useCallback } from "react";
import { useNavigate } from "react-router";
import { getCurrentUser } from "../utils/auth";

export function useApiFetch() {
  const navigate = useNavigate();

  const apiFetch = useCallback(
    async (
      input: RequestInfo | URL,
      init?: RequestInit,
    ): Promise<Response | null> => {
      const response = await fetch(input, {
        ...init,
        credentials: "include",
      });

      if (response.status === 401) {
        navigate("/login", { replace: true });
        return null;
      }

      if (response.status === 403) {
        const user = await getCurrentUser();

        if (user?.role === "partner") {
          navigate("/forbidden", {
            replace: true,
            state: { returnTo: "/partner/ordercentral" },
          });
          return null;
        }

        navigate("/forbidden", {
          replace: true,
          state: { returnTo: "/" },
        });
        return null;
      }

      return response;
    },
    [navigate],
  );

  return apiFetch;
}
