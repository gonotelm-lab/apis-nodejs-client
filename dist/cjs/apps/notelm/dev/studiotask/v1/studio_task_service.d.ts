import { type CallOptions, type ChannelCredentials, Client, type ClientOptions, type ClientUnaryCall, type handleUnaryCall, type Metadata, type ServiceError, type UntypedServiceImplementation } from "@grpc/grpc-js";
import { CancelStudioTaskRequest, CancelStudioTaskResponse, GetStudioTaskRequest, GetStudioTaskResponse } from "./studio_task.js";
export type StudioTaskServiceService = typeof StudioTaskServiceService;
export declare const StudioTaskServiceService: {
    readonly getStudioTask: {
        readonly path: "/apps.notelm.dev.studiotask.v1.StudioTaskService/GetStudioTask";
        readonly requestStream: false;
        readonly responseStream: false;
        readonly requestSerialize: (value: GetStudioTaskRequest) => Buffer;
        readonly requestDeserialize: (value: Buffer) => GetStudioTaskRequest;
        readonly responseSerialize: (value: GetStudioTaskResponse) => Buffer;
        readonly responseDeserialize: (value: Buffer) => GetStudioTaskResponse;
    };
    readonly cancelStudioTask: {
        readonly path: "/apps.notelm.dev.studiotask.v1.StudioTaskService/CancelStudioTask";
        readonly requestStream: false;
        readonly responseStream: false;
        readonly requestSerialize: (value: CancelStudioTaskRequest) => Buffer;
        readonly requestDeserialize: (value: Buffer) => CancelStudioTaskRequest;
        readonly responseSerialize: (value: CancelStudioTaskResponse) => Buffer;
        readonly responseDeserialize: (value: Buffer) => CancelStudioTaskResponse;
    };
};
export interface StudioTaskServiceServer extends UntypedServiceImplementation {
    getStudioTask: handleUnaryCall<GetStudioTaskRequest, GetStudioTaskResponse>;
    cancelStudioTask: handleUnaryCall<CancelStudioTaskRequest, CancelStudioTaskResponse>;
}
export interface StudioTaskServiceClient extends Client {
    getStudioTask(request: GetStudioTaskRequest, callback: (error: ServiceError | null, response: GetStudioTaskResponse) => void): ClientUnaryCall;
    getStudioTask(request: GetStudioTaskRequest, metadata: Metadata, callback: (error: ServiceError | null, response: GetStudioTaskResponse) => void): ClientUnaryCall;
    getStudioTask(request: GetStudioTaskRequest, metadata: Metadata, options: Partial<CallOptions>, callback: (error: ServiceError | null, response: GetStudioTaskResponse) => void): ClientUnaryCall;
    cancelStudioTask(request: CancelStudioTaskRequest, callback: (error: ServiceError | null, response: CancelStudioTaskResponse) => void): ClientUnaryCall;
    cancelStudioTask(request: CancelStudioTaskRequest, metadata: Metadata, callback: (error: ServiceError | null, response: CancelStudioTaskResponse) => void): ClientUnaryCall;
    cancelStudioTask(request: CancelStudioTaskRequest, metadata: Metadata, options: Partial<CallOptions>, callback: (error: ServiceError | null, response: CancelStudioTaskResponse) => void): ClientUnaryCall;
}
export declare const StudioTaskServiceClient: {
    new (address: string, credentials: ChannelCredentials, options?: Partial<ClientOptions>): StudioTaskServiceClient;
    service: typeof StudioTaskServiceService;
    serviceName: string;
};
