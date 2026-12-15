// package: viam.service.statemachine.v1
// file: service/statemachine/v1/state_machine.proto

import * as service_statemachine_v1_state_machine_pb from "../../../service/statemachine/v1/state_machine_pb";
import * as common_v1_common_pb from "../../../common/v1/common_pb";
import {grpc} from "@improbable-eng/grpc-web";

type StateMachineServiceGetState = {
  readonly methodName: string;
  readonly service: typeof StateMachineService;
  readonly requestStream: false;
  readonly responseStream: false;
  readonly requestType: typeof service_statemachine_v1_state_machine_pb.GetStateRequest;
  readonly responseType: typeof service_statemachine_v1_state_machine_pb.GetStateResponse;
};

type StateMachineServiceSendEvent = {
  readonly methodName: string;
  readonly service: typeof StateMachineService;
  readonly requestStream: false;
  readonly responseStream: false;
  readonly requestType: typeof service_statemachine_v1_state_machine_pb.SendEventRequest;
  readonly responseType: typeof service_statemachine_v1_state_machine_pb.SendEventResponse;
};

type StateMachineServiceGetHistory = {
  readonly methodName: string;
  readonly service: typeof StateMachineService;
  readonly requestStream: false;
  readonly responseStream: false;
  readonly requestType: typeof service_statemachine_v1_state_machine_pb.GetHistoryRequest;
  readonly responseType: typeof service_statemachine_v1_state_machine_pb.GetHistoryResponse;
};

type StateMachineServiceGetDefinition = {
  readonly methodName: string;
  readonly service: typeof StateMachineService;
  readonly requestStream: false;
  readonly responseStream: false;
  readonly requestType: typeof service_statemachine_v1_state_machine_pb.GetDefinitionRequest;
  readonly responseType: typeof service_statemachine_v1_state_machine_pb.GetDefinitionResponse;
};

type StateMachineServiceStop = {
  readonly methodName: string;
  readonly service: typeof StateMachineService;
  readonly requestStream: false;
  readonly responseStream: false;
  readonly requestType: typeof service_statemachine_v1_state_machine_pb.StopRequest;
  readonly responseType: typeof service_statemachine_v1_state_machine_pb.StopResponse;
};

type StateMachineServiceReset = {
  readonly methodName: string;
  readonly service: typeof StateMachineService;
  readonly requestStream: false;
  readonly responseStream: false;
  readonly requestType: typeof service_statemachine_v1_state_machine_pb.ResetRequest;
  readonly responseType: typeof service_statemachine_v1_state_machine_pb.ResetResponse;
};

type StateMachineServiceDoCommand = {
  readonly methodName: string;
  readonly service: typeof StateMachineService;
  readonly requestStream: false;
  readonly responseStream: false;
  readonly requestType: typeof common_v1_common_pb.DoCommandRequest;
  readonly responseType: typeof common_v1_common_pb.DoCommandResponse;
};

type StateMachineServiceGetStatus = {
  readonly methodName: string;
  readonly service: typeof StateMachineService;
  readonly requestStream: false;
  readonly responseStream: false;
  readonly requestType: typeof common_v1_common_pb.GetStatusRequest;
  readonly responseType: typeof common_v1_common_pb.GetStatusResponse;
};

export class StateMachineService {
  static readonly serviceName: string;
  static readonly GetState: StateMachineServiceGetState;
  static readonly SendEvent: StateMachineServiceSendEvent;
  static readonly GetHistory: StateMachineServiceGetHistory;
  static readonly GetDefinition: StateMachineServiceGetDefinition;
  static readonly Stop: StateMachineServiceStop;
  static readonly Reset: StateMachineServiceReset;
  static readonly DoCommand: StateMachineServiceDoCommand;
  static readonly GetStatus: StateMachineServiceGetStatus;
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

export class StateMachineServiceClient {
  readonly serviceHost: string;

  constructor(serviceHost: string, options?: grpc.RpcOptions);
  getState(
    requestMessage: service_statemachine_v1_state_machine_pb.GetStateRequest,
    metadata: grpc.Metadata,
    callback: (error: ServiceError|null, responseMessage: service_statemachine_v1_state_machine_pb.GetStateResponse|null) => void
  ): UnaryResponse;
  getState(
    requestMessage: service_statemachine_v1_state_machine_pb.GetStateRequest,
    callback: (error: ServiceError|null, responseMessage: service_statemachine_v1_state_machine_pb.GetStateResponse|null) => void
  ): UnaryResponse;
  sendEvent(
    requestMessage: service_statemachine_v1_state_machine_pb.SendEventRequest,
    metadata: grpc.Metadata,
    callback: (error: ServiceError|null, responseMessage: service_statemachine_v1_state_machine_pb.SendEventResponse|null) => void
  ): UnaryResponse;
  sendEvent(
    requestMessage: service_statemachine_v1_state_machine_pb.SendEventRequest,
    callback: (error: ServiceError|null, responseMessage: service_statemachine_v1_state_machine_pb.SendEventResponse|null) => void
  ): UnaryResponse;
  getHistory(
    requestMessage: service_statemachine_v1_state_machine_pb.GetHistoryRequest,
    metadata: grpc.Metadata,
    callback: (error: ServiceError|null, responseMessage: service_statemachine_v1_state_machine_pb.GetHistoryResponse|null) => void
  ): UnaryResponse;
  getHistory(
    requestMessage: service_statemachine_v1_state_machine_pb.GetHistoryRequest,
    callback: (error: ServiceError|null, responseMessage: service_statemachine_v1_state_machine_pb.GetHistoryResponse|null) => void
  ): UnaryResponse;
  getDefinition(
    requestMessage: service_statemachine_v1_state_machine_pb.GetDefinitionRequest,
    metadata: grpc.Metadata,
    callback: (error: ServiceError|null, responseMessage: service_statemachine_v1_state_machine_pb.GetDefinitionResponse|null) => void
  ): UnaryResponse;
  getDefinition(
    requestMessage: service_statemachine_v1_state_machine_pb.GetDefinitionRequest,
    callback: (error: ServiceError|null, responseMessage: service_statemachine_v1_state_machine_pb.GetDefinitionResponse|null) => void
  ): UnaryResponse;
  stop(
    requestMessage: service_statemachine_v1_state_machine_pb.StopRequest,
    metadata: grpc.Metadata,
    callback: (error: ServiceError|null, responseMessage: service_statemachine_v1_state_machine_pb.StopResponse|null) => void
  ): UnaryResponse;
  stop(
    requestMessage: service_statemachine_v1_state_machine_pb.StopRequest,
    callback: (error: ServiceError|null, responseMessage: service_statemachine_v1_state_machine_pb.StopResponse|null) => void
  ): UnaryResponse;
  reset(
    requestMessage: service_statemachine_v1_state_machine_pb.ResetRequest,
    metadata: grpc.Metadata,
    callback: (error: ServiceError|null, responseMessage: service_statemachine_v1_state_machine_pb.ResetResponse|null) => void
  ): UnaryResponse;
  reset(
    requestMessage: service_statemachine_v1_state_machine_pb.ResetRequest,
    callback: (error: ServiceError|null, responseMessage: service_statemachine_v1_state_machine_pb.ResetResponse|null) => void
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
  getStatus(
    requestMessage: common_v1_common_pb.GetStatusRequest,
    metadata: grpc.Metadata,
    callback: (error: ServiceError|null, responseMessage: common_v1_common_pb.GetStatusResponse|null) => void
  ): UnaryResponse;
  getStatus(
    requestMessage: common_v1_common_pb.GetStatusRequest,
    callback: (error: ServiceError|null, responseMessage: common_v1_common_pb.GetStatusResponse|null) => void
  ): UnaryResponse;
}

