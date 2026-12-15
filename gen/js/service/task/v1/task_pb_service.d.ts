// package: viam.service.task.v1
// file: service/task/v1/task.proto

import * as service_task_v1_task_pb from "../../../service/task/v1/task_pb";
import * as common_v1_common_pb from "../../../common/v1/common_pb";
import {grpc} from "@improbable-eng/grpc-web";

type TaskServiceRun = {
  readonly methodName: string;
  readonly service: typeof TaskService;
  readonly requestStream: false;
  readonly responseStream: false;
  readonly requestType: typeof service_task_v1_task_pb.RunRequest;
  readonly responseType: typeof service_task_v1_task_pb.RunResponse;
};

type TaskServiceStop = {
  readonly methodName: string;
  readonly service: typeof TaskService;
  readonly requestStream: false;
  readonly responseStream: false;
  readonly requestType: typeof service_task_v1_task_pb.StopRequest;
  readonly responseType: typeof service_task_v1_task_pb.StopResponse;
};

type TaskServiceGetTaskStatus = {
  readonly methodName: string;
  readonly service: typeof TaskService;
  readonly requestStream: false;
  readonly responseStream: false;
  readonly requestType: typeof service_task_v1_task_pb.GetTaskStatusRequest;
  readonly responseType: typeof service_task_v1_task_pb.GetTaskStatusResponse;
};

type TaskServiceGetStatus = {
  readonly methodName: string;
  readonly service: typeof TaskService;
  readonly requestStream: false;
  readonly responseStream: false;
  readonly requestType: typeof common_v1_common_pb.GetStatusRequest;
  readonly responseType: typeof common_v1_common_pb.GetStatusResponse;
};

type TaskServiceDoCommand = {
  readonly methodName: string;
  readonly service: typeof TaskService;
  readonly requestStream: false;
  readonly responseStream: false;
  readonly requestType: typeof common_v1_common_pb.DoCommandRequest;
  readonly responseType: typeof common_v1_common_pb.DoCommandResponse;
};

export class TaskService {
  static readonly serviceName: string;
  static readonly Run: TaskServiceRun;
  static readonly Stop: TaskServiceStop;
  static readonly GetTaskStatus: TaskServiceGetTaskStatus;
  static readonly GetStatus: TaskServiceGetStatus;
  static readonly DoCommand: TaskServiceDoCommand;
}

export type ServiceError = { message: string, code: number; metadata: grpc.Metadata }
export type Status = { details: string, code: number; metadata: grpc.Metadata }

interface UnaryResponse {
  cancel(): void;
}
interface ResponseStream<T> {
  cancel(): void;
  on(type: 'data', handler: (message: T) => void): ResponseStream<T>;
  on(type: 'end', handler: (status?: Status) => void): ResponseStream<T>;
  on(type: 'status', handler: (status: Status) => void): ResponseStream<T>;
}
interface RequestStream<T> {
  write(message: T): RequestStream<T>;
  end(): void;
  cancel(): void;
  on(type: 'end', handler: (status?: Status) => void): RequestStream<T>;
  on(type: 'status', handler: (status: Status) => void): RequestStream<T>;
}
interface BidirectionalStream<ReqT, ResT> {
  write(message: ReqT): BidirectionalStream<ReqT, ResT>;
  end(): void;
  cancel(): void;
  on(type: 'data', handler: (message: ResT) => void): BidirectionalStream<ReqT, ResT>;
  on(type: 'end', handler: (status?: Status) => void): BidirectionalStream<ReqT, ResT>;
  on(type: 'status', handler: (status: Status) => void): BidirectionalStream<ReqT, ResT>;
}

export class TaskServiceClient {
  readonly serviceHost: string;

  constructor(serviceHost: string, options?: grpc.RpcOptions);
  run(
    requestMessage: service_task_v1_task_pb.RunRequest,
    metadata: grpc.Metadata,
    callback: (error: ServiceError|null, responseMessage: service_task_v1_task_pb.RunResponse|null) => void
  ): UnaryResponse;
  run(
    requestMessage: service_task_v1_task_pb.RunRequest,
    callback: (error: ServiceError|null, responseMessage: service_task_v1_task_pb.RunResponse|null) => void
  ): UnaryResponse;
  stop(
    requestMessage: service_task_v1_task_pb.StopRequest,
    metadata: grpc.Metadata,
    callback: (error: ServiceError|null, responseMessage: service_task_v1_task_pb.StopResponse|null) => void
  ): UnaryResponse;
  stop(
    requestMessage: service_task_v1_task_pb.StopRequest,
    callback: (error: ServiceError|null, responseMessage: service_task_v1_task_pb.StopResponse|null) => void
  ): UnaryResponse;
  getTaskStatus(
    requestMessage: service_task_v1_task_pb.GetTaskStatusRequest,
    metadata: grpc.Metadata,
    callback: (error: ServiceError|null, responseMessage: service_task_v1_task_pb.GetTaskStatusResponse|null) => void
  ): UnaryResponse;
  getTaskStatus(
    requestMessage: service_task_v1_task_pb.GetTaskStatusRequest,
    callback: (error: ServiceError|null, responseMessage: service_task_v1_task_pb.GetTaskStatusResponse|null) => void
  ): UnaryResponse;
  getStatus(
    requestMessage: common_v1_common_pb.GetStatusRequest,
    metadata: grpc.Metadata,
    callback: (error: ServiceError|null, responseMessage: common_v1_common_pb.GetStatusResponse|null) => void
  ): UnaryResponse;
  getStatus(
    requestMessage: common_v1_common_pb.GetStatusRequest,
    callback: (error: ServiceError|null, responseMessage: common_v1_common_pb.GetStatusResponse|null) => void
  ): UnaryResponse;
  doCommand(
    requestMessage: common_v1_common_pb.DoCommandRequest,
    metadata: grpc.Metadata,
    callback: (error: ServiceError|null, responseMessage: common_v1_common_pb.DoCommandResponse|null) => void
  ): UnaryResponse;
  doCommand(
    requestMessage: common_v1_common_pb.DoCommandRequest,
    callback: (error: ServiceError|null, responseMessage: common_v1_common_pb.DoCommandResponse|null) => void
  ): UnaryResponse;
}

