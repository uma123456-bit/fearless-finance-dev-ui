import { FetchQueryOptions, QueryFunction, QueryKey, useQueryClient } from "@tanstack/react-query";
import { useCallback, useMemo, useState } from "react";

export function useLazyQuery(queryFn, options) {
  const queryClient = useQueryClient();

  const [data, setData] = useState();
  const [isLoading, setIsLoading] = useState(false);

  const trigger = useCallback(
    async (queryKey) => {
      setIsLoading(true);

      return await queryClient.ensureQueryData(queryKey, queryFn, options).then((res) => {
        setData(res);
        setIsLoading(false);

        return res;
      });
    },
    [options, queryClient, queryFn]
  );

  const result = useMemo(
    () => ({
      trigger,
      isLoading,
      data,
    }),
    [data, isLoading, trigger]
  );

  return result;
}
