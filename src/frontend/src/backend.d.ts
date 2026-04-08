import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export type Timestamp = bigint;
export interface TransformationOutput {
    status: bigint;
    body: Uint8Array;
    headers: Array<http_header>;
}
export interface TransformationInput {
    context: Uint8Array;
    response: http_request_result;
}
export type JobId = bigint;
export interface VideoJob {
    id: JobId;
    status: VideoStatus;
    duration: string;
    error_message?: string;
    created_at: Timestamp;
    video_url?: string;
    style: string;
    thumbnail_url?: string;
    prompt: string;
    completed_at?: Timestamp;
    aspect_ratio: string;
}
export interface http_header {
    value: string;
    name: string;
}
export interface http_request_result {
    status: bigint;
    body: Uint8Array;
    headers: Array<http_header>;
}
export enum VideoStatus {
    completed = "completed",
    queued = "queued",
    processing = "processing",
    failed = "failed"
}
export interface backendInterface {
    createJob(prompt: string, style: string, aspect_ratio: string, duration: string): Promise<bigint>;
    deleteJob(id: bigint): Promise<boolean>;
    getJob(id: bigint): Promise<VideoJob | null>;
    listJobs(): Promise<Array<VideoJob>>;
    transform(input: TransformationInput): Promise<TransformationOutput>;
    triggerVideoGeneration(id: bigint): Promise<void>;
    updateJobStatus(id: bigint, newStatus: VideoStatus, video_url: string | null, error_message: string | null): Promise<void>;
}
