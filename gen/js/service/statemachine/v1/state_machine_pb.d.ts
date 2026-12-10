// package: viam.service.statemachine.v1
// file: service/statemachine/v1/state_machine.proto

import * as jspb from "google-protobuf";
import * as common_v1_common_pb from "../../../common/v1/common_pb";
import * as google_api_annotations_pb from "../../../google/api/annotations_pb";
import * as google_protobuf_duration_pb from "google-protobuf/google/protobuf/duration_pb";
import * as google_protobuf_struct_pb from "google-protobuf/google/protobuf/struct_pb";
import * as google_protobuf_timestamp_pb from "google-protobuf/google/protobuf/timestamp_pb";
import * as service_task_v1_task_pb from "../../../service/task/v1/task_pb";

export class Transition extends jspb.Message {
  clearFromPathList(): void;
  getFromPathList(): Array<string>;
  setFromPathList(value: Array<string>): void;
  addFromPath(value: string, index?: number): string;

  clearToPathList(): void;
  getToPathList(): Array<string>;
  setToPathList(value: Array<string>): void;
  addToPath(value: string, index?: number): string;

  getTrigger(): string;
  setTrigger(value: string): void;

  hasTimestamp(): boolean;
  clearTimestamp(): void;
  getTimestamp(): google_protobuf_timestamp_pb.Timestamp | undefined;
  setTimestamp(value?: google_protobuf_timestamp_pb.Timestamp): void;

  hasTaskResult(): boolean;
  clearTaskResult(): void;
  getTaskResult(): service_task_v1_task_pb.Result | undefined;
  setTaskResult(value?: service_task_v1_task_pb.Result): void;

  getSource(): TransitionSourceMap[keyof TransitionSourceMap];
  setSource(value: TransitionSourceMap[keyof TransitionSourceMap]): void;

  getSeq(): number;
  setSeq(value: number): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): Transition.AsObject;
  static toObject(includeInstance: boolean, msg: Transition): Transition.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: Transition, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): Transition;
  static deserializeBinaryFromReader(message: Transition, reader: jspb.BinaryReader): Transition;
}

export namespace Transition {
  export type AsObject = {
    fromPathList: Array<string>,
    toPathList: Array<string>,
    trigger: string,
    timestamp?: google_protobuf_timestamp_pb.Timestamp.AsObject,
    taskResult?: service_task_v1_task_pb.Result.AsObject,
    source: TransitionSourceMap[keyof TransitionSourceMap],
    seq: number,
  }
}

export class JobHistory extends jspb.Message {
  getJobId(): string;
  setJobId(value: string): void;

  hasStartedAt(): boolean;
  clearStartedAt(): void;
  getStartedAt(): google_protobuf_timestamp_pb.Timestamp | undefined;
  setStartedAt(value?: google_protobuf_timestamp_pb.Timestamp): void;

  clearTransitionsList(): void;
  getTransitionsList(): Array<Transition>;
  setTransitionsList(value: Array<Transition>): void;
  addTransitions(value?: Transition, index?: number): Transition;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): JobHistory.AsObject;
  static toObject(includeInstance: boolean, msg: JobHistory): JobHistory.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: JobHistory, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): JobHistory;
  static deserializeBinaryFromReader(message: JobHistory, reader: jspb.BinaryReader): JobHistory;
}

export namespace JobHistory {
  export type AsObject = {
    jobId: string,
    startedAt?: google_protobuf_timestamp_pb.Timestamp.AsObject,
    transitionsList: Array<Transition.AsObject>,
  }
}

export class GetStateRequest extends jspb.Message {
  getName(): string;
  setName(value: string): void;

  hasExtra(): boolean;
  clearExtra(): void;
  getExtra(): google_protobuf_struct_pb.Struct | undefined;
  setExtra(value?: google_protobuf_struct_pb.Struct): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): GetStateRequest.AsObject;
  static toObject(includeInstance: boolean, msg: GetStateRequest): GetStateRequest.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: GetStateRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): GetStateRequest;
  static deserializeBinaryFromReader(message: GetStateRequest, reader: jspb.BinaryReader): GetStateRequest;
}

export namespace GetStateRequest {
  export type AsObject = {
    name: string,
    extra?: google_protobuf_struct_pb.Struct.AsObject,
  }
}

export class GetStateResponse extends jspb.Message {
  clearPathList(): void;
  getPathList(): Array<string>;
  setPathList(value: Array<string>): void;
  addPath(value: string, index?: number): string;

  getStatus(): StatusMap[keyof StatusMap];
  setStatus(value: StatusMap[keyof StatusMap]): void;

  hasContext(): boolean;
  clearContext(): void;
  getContext(): google_protobuf_struct_pb.Struct | undefined;
  setContext(value?: google_protobuf_struct_pb.Struct): void;

  hasEnteredAt(): boolean;
  clearEnteredAt(): void;
  getEnteredAt(): google_protobuf_timestamp_pb.Timestamp | undefined;
  setEnteredAt(value?: google_protobuf_timestamp_pb.Timestamp): void;

  hasTaskProgress(): boolean;
  clearTaskProgress(): void;
  getTaskProgress(): service_task_v1_task_pb.Progress | undefined;
  setTaskProgress(value?: service_task_v1_task_pb.Progress): void;

  getJobId(): string;
  setJobId(value: string): void;

  getSeq(): number;
  setSeq(value: number): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): GetStateResponse.AsObject;
  static toObject(includeInstance: boolean, msg: GetStateResponse): GetStateResponse.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: GetStateResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): GetStateResponse;
  static deserializeBinaryFromReader(message: GetStateResponse, reader: jspb.BinaryReader): GetStateResponse;
}

export namespace GetStateResponse {
  export type AsObject = {
    pathList: Array<string>,
    status: StatusMap[keyof StatusMap],
    context?: google_protobuf_struct_pb.Struct.AsObject,
    enteredAt?: google_protobuf_timestamp_pb.Timestamp.AsObject,
    taskProgress?: service_task_v1_task_pb.Progress.AsObject,
    jobId: string,
    seq: number,
  }
}

export class SendEventRequest extends jspb.Message {
  getName(): string;
  setName(value: string): void;

  getEvent(): string;
  setEvent(value: string): void;

  hasPayload(): boolean;
  clearPayload(): void;
  getPayload(): google_protobuf_struct_pb.Struct | undefined;
  setPayload(value?: google_protobuf_struct_pb.Struct): void;

  hasExpectedSeq(): boolean;
  clearExpectedSeq(): void;
  getExpectedSeq(): number;
  setExpectedSeq(value: number): void;

  hasExtra(): boolean;
  clearExtra(): void;
  getExtra(): google_protobuf_struct_pb.Struct | undefined;
  setExtra(value?: google_protobuf_struct_pb.Struct): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): SendEventRequest.AsObject;
  static toObject(includeInstance: boolean, msg: SendEventRequest): SendEventRequest.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: SendEventRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): SendEventRequest;
  static deserializeBinaryFromReader(message: SendEventRequest, reader: jspb.BinaryReader): SendEventRequest;
}

export namespace SendEventRequest {
  export type AsObject = {
    name: string,
    event: string,
    payload?: google_protobuf_struct_pb.Struct.AsObject,
    expectedSeq: number,
    extra?: google_protobuf_struct_pb.Struct.AsObject,
  }
}

export class SendEventResponse extends jspb.Message {
  getHandled(): boolean;
  setHandled(value: boolean): void;

  clearPathList(): void;
  getPathList(): Array<string>;
  setPathList(value: Array<string>): void;
  addPath(value: string, index?: number): string;

  getSeq(): number;
  setSeq(value: number): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): SendEventResponse.AsObject;
  static toObject(includeInstance: boolean, msg: SendEventResponse): SendEventResponse.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: SendEventResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): SendEventResponse;
  static deserializeBinaryFromReader(message: SendEventResponse, reader: jspb.BinaryReader): SendEventResponse;
}

export namespace SendEventResponse {
  export type AsObject = {
    handled: boolean,
    pathList: Array<string>,
    seq: number,
  }
}

export class GetHistoryRequest extends jspb.Message {
  getName(): string;
  setName(value: string): void;

  getLimit(): number;
  setLimit(value: number): void;

  getJobId(): string;
  setJobId(value: string): void;

  hasExtra(): boolean;
  clearExtra(): void;
  getExtra(): google_protobuf_struct_pb.Struct | undefined;
  setExtra(value?: google_protobuf_struct_pb.Struct): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): GetHistoryRequest.AsObject;
  static toObject(includeInstance: boolean, msg: GetHistoryRequest): GetHistoryRequest.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: GetHistoryRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): GetHistoryRequest;
  static deserializeBinaryFromReader(message: GetHistoryRequest, reader: jspb.BinaryReader): GetHistoryRequest;
}

export namespace GetHistoryRequest {
  export type AsObject = {
    name: string,
    limit: number,
    jobId: string,
    extra?: google_protobuf_struct_pb.Struct.AsObject,
  }
}

export class GetHistoryResponse extends jspb.Message {
  clearJobsList(): void;
  getJobsList(): Array<JobHistory>;
  setJobsList(value: Array<JobHistory>): void;
  addJobs(value?: JobHistory, index?: number): JobHistory;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): GetHistoryResponse.AsObject;
  static toObject(includeInstance: boolean, msg: GetHistoryResponse): GetHistoryResponse.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: GetHistoryResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): GetHistoryResponse;
  static deserializeBinaryFromReader(message: GetHistoryResponse, reader: jspb.BinaryReader): GetHistoryResponse;
}

export namespace GetHistoryResponse {
  export type AsObject = {
    jobsList: Array<JobHistory.AsObject>,
  }
}

export class GetDefinitionRequest extends jspb.Message {
  getName(): string;
  setName(value: string): void;

  hasExtra(): boolean;
  clearExtra(): void;
  getExtra(): google_protobuf_struct_pb.Struct | undefined;
  setExtra(value?: google_protobuf_struct_pb.Struct): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): GetDefinitionRequest.AsObject;
  static toObject(includeInstance: boolean, msg: GetDefinitionRequest): GetDefinitionRequest.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: GetDefinitionRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): GetDefinitionRequest;
  static deserializeBinaryFromReader(message: GetDefinitionRequest, reader: jspb.BinaryReader): GetDefinitionRequest;
}

export namespace GetDefinitionRequest {
  export type AsObject = {
    name: string,
    extra?: google_protobuf_struct_pb.Struct.AsObject,
  }
}

export class TransitionTarget extends jspb.Message {
  getKind(): TransitionTargetKindMap[keyof TransitionTargetKindMap];
  setKind(value: TransitionTargetKindMap[keyof TransitionTargetKindMap]): void;

  clearPathList(): void;
  getPathList(): Array<string>;
  setPathList(value: Array<string>): void;
  addPath(value: string, index?: number): string;

  getName(): string;
  setName(value: string): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): TransitionTarget.AsObject;
  static toObject(includeInstance: boolean, msg: TransitionTarget): TransitionTarget.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: TransitionTarget, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): TransitionTarget;
  static deserializeBinaryFromReader(message: TransitionTarget, reader: jspb.BinaryReader): TransitionTarget;
}

export namespace TransitionTarget {
  export type AsObject = {
    kind: TransitionTargetKindMap[keyof TransitionTargetKindMap],
    pathList: Array<string>,
    name: string,
  }
}

export class StateDefinition extends jspb.Message {
  clearPathList(): void;
  getPathList(): Array<string>;
  setPathList(value: Array<string>): void;
  addPath(value: string, index?: number): string;

  getInitial(): string;
  setInitial(value: string): void;

  getOnMap(): jspb.Map<string, TransitionTarget>;
  clearOnMap(): void;
  getTask(): string;
  setTask(value: string): void;

  hasTimeout(): boolean;
  clearTimeout(): void;
  getTimeout(): google_protobuf_duration_pb.Duration | undefined;
  setTimeout(value?: google_protobuf_duration_pb.Duration): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): StateDefinition.AsObject;
  static toObject(includeInstance: boolean, msg: StateDefinition): StateDefinition.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: StateDefinition, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): StateDefinition;
  static deserializeBinaryFromReader(message: StateDefinition, reader: jspb.BinaryReader): StateDefinition;
}

export namespace StateDefinition {
  export type AsObject = {
    pathList: Array<string>,
    initial: string,
    onMap: Array<[string, TransitionTarget.AsObject]>,
    task: string,
    timeout?: google_protobuf_duration_pb.Duration.AsObject,
  }
}

export class GetDefinitionResponse extends jspb.Message {
  getInitial(): string;
  setInitial(value: string): void;

  clearStatesList(): void;
  getStatesList(): Array<StateDefinition>;
  setStatesList(value: Array<StateDefinition>): void;
  addStates(value?: StateDefinition, index?: number): StateDefinition;

  clearEventsList(): void;
  getEventsList(): Array<string>;
  setEventsList(value: Array<string>): void;
  addEvents(value: string, index?: number): string;

  getOnMap(): jspb.Map<string, TransitionTarget>;
  clearOnMap(): void;
  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): GetDefinitionResponse.AsObject;
  static toObject(includeInstance: boolean, msg: GetDefinitionResponse): GetDefinitionResponse.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: GetDefinitionResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): GetDefinitionResponse;
  static deserializeBinaryFromReader(message: GetDefinitionResponse, reader: jspb.BinaryReader): GetDefinitionResponse;
}

export namespace GetDefinitionResponse {
  export type AsObject = {
    initial: string,
    statesList: Array<StateDefinition.AsObject>,
    eventsList: Array<string>,
    onMap: Array<[string, TransitionTarget.AsObject]>,
  }
}

export class StopRequest extends jspb.Message {
  getName(): string;
  setName(value: string): void;

  hasExtra(): boolean;
  clearExtra(): void;
  getExtra(): google_protobuf_struct_pb.Struct | undefined;
  setExtra(value?: google_protobuf_struct_pb.Struct): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): StopRequest.AsObject;
  static toObject(includeInstance: boolean, msg: StopRequest): StopRequest.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: StopRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): StopRequest;
  static deserializeBinaryFromReader(message: StopRequest, reader: jspb.BinaryReader): StopRequest;
}

export namespace StopRequest {
  export type AsObject = {
    name: string,
    extra?: google_protobuf_struct_pb.Struct.AsObject,
  }
}

export class StopResponse extends jspb.Message {
  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): StopResponse.AsObject;
  static toObject(includeInstance: boolean, msg: StopResponse): StopResponse.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: StopResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): StopResponse;
  static deserializeBinaryFromReader(message: StopResponse, reader: jspb.BinaryReader): StopResponse;
}

export namespace StopResponse {
  export type AsObject = {
  }
}

export class ResetRequest extends jspb.Message {
  getName(): string;
  setName(value: string): void;

  hasExtra(): boolean;
  clearExtra(): void;
  getExtra(): google_protobuf_struct_pb.Struct | undefined;
  setExtra(value?: google_protobuf_struct_pb.Struct): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): ResetRequest.AsObject;
  static toObject(includeInstance: boolean, msg: ResetRequest): ResetRequest.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: ResetRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): ResetRequest;
  static deserializeBinaryFromReader(message: ResetRequest, reader: jspb.BinaryReader): ResetRequest;
}

export namespace ResetRequest {
  export type AsObject = {
    name: string,
    extra?: google_protobuf_struct_pb.Struct.AsObject,
  }
}

export class ResetResponse extends jspb.Message {
  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): ResetResponse.AsObject;
  static toObject(includeInstance: boolean, msg: ResetResponse): ResetResponse.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: ResetResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): ResetResponse;
  static deserializeBinaryFromReader(message: ResetResponse, reader: jspb.BinaryReader): ResetResponse;
}

export namespace ResetResponse {
  export type AsObject = {
  }
}

export interface StatusMap {
  STATUS_UNSPECIFIED: 0;
  STATUS_RUNNING: 1;
  STATUS_STOPPED: 2;
  STATUS_FAULTED: 3;
}

export const Status: StatusMap;

export interface TransitionSourceMap {
  TRANSITION_SOURCE_UNSPECIFIED: 0;
  TRANSITION_SOURCE_INITIAL: 1;
  TRANSITION_SOURCE_OUTCOME: 2;
  TRANSITION_SOURCE_EVENT: 3;
  TRANSITION_SOURCE_TIMEOUT: 4;
  TRANSITION_SOURCE_STOP: 5;
  TRANSITION_SOURCE_RESET: 6;
  TRANSITION_SOURCE_FAULT: 7;
  TRANSITION_SOURCE_WATCHER: 8;
}

export const TransitionSource: TransitionSourceMap;

export interface TransitionTargetKindMap {
  TRANSITION_TARGET_KIND_UNSPECIFIED: 0;
  TRANSITION_TARGET_KIND_STATE: 1;
  TRANSITION_TARGET_KIND_HISTORY: 2;
  TRANSITION_TARGET_KIND_DONE: 3;
}

export const TransitionTargetKind: TransitionTargetKindMap;

