import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { fetchPendingStaff, approveStaff } from "../api/admin";
import { useToast } from "./use-toast";

export function useAdmin() {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: pendingStaff, isLoading } = useQuery({
    queryKey: ["pending-staff"],
    queryFn: fetchPendingStaff,
  });

  const approveMutation = useMutation({
    mutationFn: approveStaff,
    onSuccess: () => {
      toast({
        title: "Staff Approved",
        description: "Staff member has been approved successfully.",
      });
      queryClient.invalidateQueries(["pending-staff"]);
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to approve staff.",
        variant: "destructive",
      });
    },
  });

  return {
    pendingStaff: pendingStaff?.data || [],
    isLoading,
    approveStaff: approveMutation.mutate,
  };
}
