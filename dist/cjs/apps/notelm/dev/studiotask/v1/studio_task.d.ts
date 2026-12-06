import { BinaryReader, BinaryWriter } from "@bufbuild/protobuf/wire";
/** StudioTask 是 Studio 产物生成任务的只读视图，供管理面按任务 id 排查。 */
export interface StudioTask {
    /** id 是 artifact id。 */
    id: string;
    namespace: string;
    taskType: string;
    payload: Buffer;
    result: Buffer;
    error: Buffer;
    state: StudioTask_State;
    createTime: Date | undefined;
    updateTime: Date | undefined;
    nextRunTime: Date | undefined;
    lastHeartbeatTime: Date | undefined;
    maxRetry: number;
    attemptNo: number;
    workerId: number;
    /** flow_task_id 是底层 flow 任务 id。 */
    flowTaskId: string;
}
export declare enum StudioTask_State {
    STATE_UNSPECIFIED = 0,
    STATE_INITED = 1,
    STATE_RUNNING = 2,
    STATE_DONE = 3,
    STATE_FAILED = 4,
    STATE_CANCELLED = 5,
    UNRECOGNIZED = -1
}
export declare function studioTask_StateFromJSON(object: any): StudioTask_State;
export declare function studioTask_StateToJSON(object: StudioTask_State): string;
export interface GetStudioTaskRequest {
    /** artifact id */
    id: string;
}
export interface GetStudioTaskResponse {
    task: StudioTask | undefined;
}
export interface CancelStudioTaskRequest {
    /** artifact id */
    id: string;
}
export interface CancelStudioTaskResponse {
}
export declare const StudioTask: MessageFns<StudioTask>;
export declare const GetStudioTaskRequest: MessageFns<GetStudioTaskRequest>;
export declare const GetStudioTaskResponse: MessageFns<GetStudioTaskResponse>;
export declare const CancelStudioTaskRequest: MessageFns<CancelStudioTaskRequest>;
export declare const CancelStudioTaskResponse: MessageFns<CancelStudioTaskResponse>;
type Builtin = Date | Function | Uint8Array | string | number | boolean | undefined;
type DeepPartial<T> = T extends Builtin ? T : T extends globalThis.Array<infer U> ? globalThis.Array<DeepPartial<U>> : T extends ReadonlyArray<infer U> ? ReadonlyArray<DeepPartial<U>> : T extends {} ? {
    [K in keyof T]?: DeepPartial<T[K]>;
} : Partial<T>;
type KeysOfUnion<T> = T extends T ? keyof T : never;
type Exact<P, I> = P extends Builtin ? P : P & {
    [K in keyof P as Extract<K, keyof I>]: Exact<P[K], I[K & keyof I]>;
} & {
    [K in Exclude<keyof I, KeysOfUnion<P>>]: never;
};
interface MessageFns<T> {
    encode(message: T, writer?: BinaryWriter): BinaryWriter;
    decode(input: BinaryReader | Uint8Array, length?: number): T;
    fromJSON(object: any): T;
    toJSON(message: T): unknown;
    create<I extends Exact<DeepPartial<T>, I>>(base?: I): T;
    fromPartial<I extends Exact<DeepPartial<T>, I>>(object: I): T;
}
export {};
