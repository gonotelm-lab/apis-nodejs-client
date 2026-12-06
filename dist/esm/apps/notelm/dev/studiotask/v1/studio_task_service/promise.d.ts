import type { ChannelCredentials, ClientOptions } from "@grpc/grpc-js";
import { type CallOptions } from "../../../../../../promise-runtime.js";
import type { GetStudioTaskRequest, GetStudioTaskResponse, CancelStudioTaskRequest, CancelStudioTaskResponse } from "../studio_task.js";
export type { ClientOptions };
export interface StudioTaskServiceClient {
    getStudioTask(request: GetStudioTaskRequest, options?: CallOptions): Promise<GetStudioTaskResponse>;
    cancelStudioTask(request: CancelStudioTaskRequest, options?: CallOptions): Promise<CancelStudioTaskResponse>;
}
export declare function createStudioTaskServiceClient(address: string, credentials?: ChannelCredentials, options?: ClientOptions): StudioTaskServiceClient;
