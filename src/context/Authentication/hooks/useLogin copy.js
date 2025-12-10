import { useQueryClient } from "@tanstack/react-query";
import { login } from "../api/authenticationApi";

export const useLogin = (userInfo) => {
  const queryClient = useQueryClient();
  const { data, error, isLoading } = useQuery(["auth/sign_in"], login(userInfo));
  return {
    data,
    error,
    isLoading,
  };
};
