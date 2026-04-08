import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { VideoStatus } from "../backend";
import type { VideoJob } from "../backend";
import { useBackend } from "./useBackend";

const JOBS_KEY = ["videoJobs"] as const;

export function useListJobs() {
  const { backend, isFetching } = useBackend();
  return useQuery<VideoJob[]>({
    queryKey: JOBS_KEY,
    queryFn: async () => {
      if (!backend) return [];
      return backend.listJobs();
    },
    enabled: !!backend && !isFetching,
    refetchInterval: 3000,
  });
}

export function useGetJob(id: bigint | null) {
  const { backend, isFetching } = useBackend();
  return useQuery<VideoJob | null>({
    queryKey: ["videoJob", id?.toString()],
    queryFn: async () => {
      if (!backend || id === null) return null;
      return backend.getJob(id);
    },
    enabled: !!backend && !isFetching && id !== null,
    refetchInterval: 3000,
  });
}

export function useCreateJob() {
  const { backend } = useBackend();
  const queryClient = useQueryClient();

  return useMutation<
    bigint,
    Error,
    { prompt: string; style: string; aspectRatio: string; duration: string }
  >({
    mutationFn: async ({ prompt, style, aspectRatio, duration }) => {
      if (!backend) throw new Error("Backend not available");
      const id = await backend.createJob(prompt, style, aspectRatio, duration);
      await backend.triggerVideoGeneration(id);
      return id;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: JOBS_KEY });
    },
  });
}

export function useDeleteJob() {
  const { backend } = useBackend();
  const queryClient = useQueryClient();

  return useMutation<boolean, Error, bigint>({
    mutationFn: async (id) => {
      if (!backend) throw new Error("Backend not available");
      return backend.deleteJob(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: JOBS_KEY });
    },
  });
}

export function useUpdateJobStatus() {
  const { backend } = useBackend();
  const queryClient = useQueryClient();

  return useMutation<
    void,
    Error,
    {
      id: bigint;
      status: VideoStatus;
      videoUrl?: string;
      errorMessage?: string;
    }
  >({
    mutationFn: async ({ id, status, videoUrl, errorMessage }) => {
      if (!backend) throw new Error("Backend not available");
      return backend.updateJobStatus(
        id,
        status,
        videoUrl ?? null,
        errorMessage ?? null,
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: JOBS_KEY });
    },
  });
}

export { VideoStatus };
