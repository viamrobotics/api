// package: viam.component.gripper.v1
// file: component/gripper/v1/gripper.proto

import * as component_gripper_v1_gripper_pb from "../../../component/gripper/v1/gripper_pb";
import * as common_v1_common_pb from "../../../common/v1/common_pb";
import {grpc} from "@improbable-eng/grpc-web";

type GripperServiceOpen = {
  readonly methodName: string;
  readonly service: typeof GripperService;
  readonly requestStream: false;
  readonly responseStream: false;
  readonly requestType: typeof component_gripper_v1_gripper_pb.OpenRequest;
  readonly responseType: typeof component_gripper_v1_gripper_pb.OpenResponse;
};

type GripperServiceGrab = {
  readonly methodName: string;
  readonly service: typeof GripperService;
  readonly requestStream: false;
  readonly responseStream: false;
  readonly requestType: typeof component_gripper_v1_gripper_pb.GrabRequest;
  readonly responseType: typeof component_gripper_v1_gripper_pb.GrabResponse;
};

type GripperServiceStop = {
  readonly methodName: string;
  readonly service: typeof GripperService;
  readonly requestStream: false;
  readonly responseStream: false;
  readonly requestType: typeof component_gripper_v1_gripper_pb.StopRequest;
  readonly responseType: typeof component_gripper_v1_gripper_pb.StopResponse;
};

type GripperServiceIsMoving = {
  readonly methodName: string;
  readonly service: typeof GripperService;
  readonly requestStream: false;
  readonly responseStream: false;
  readonly requestType: typeof component_gripper_v1_gripper_pb.IsMovingRequest;
  readonly responseType: typeof component_gripper_v1_gripper_pb.IsMovingResponse;
};

type GripperServiceIsHoldingSomething = {
  readonly methodName: string;
  readonly service: typeof GripperService;
  readonly requestStream: false;
  readonly responseStream: false;
  readonly requestType: typeof component_gripper_v1_gripper_pb.IsHoldingSomethingRequest;
  readonly responseType: typeof component_gripper_v1_gripper_pb.IsHoldingSomethingResponse;
};

type GripperServiceGetCurrentInputs = {
  readonly methodName: string;
  readonly service: typeof GripperService;
  readonly requestStream: false;
  readonly responseStream: false;
  readonly requestType: typeof component_gripper_v1_gripper_pb.GetCurrentInputsRequest;
  readonly responseType: typeof component_gripper_v1_gripper_pb.GetCurrentInputsResponse;
};

type GripperServiceGoToInputs = {
  readonly methodName: string;
  readonly service: typeof GripperService;
  readonly requestStream: false;
  readonly responseStream: false;
  readonly requestType: typeof component_gripper_v1_gripper_pb.GoToInputsRequest;
  readonly responseType: typeof component_gripper_v1_gripper_pb.GoToInputsResponse;
};

type GripperServiceSetPercentOpen = {
  readonly methodName: string;
  readonly service: typeof GripperService;
  readonly requestStream: false;
  readonly responseStream: false;
  readonly requestType: typeof component_gripper_v1_gripper_pb.SetPercentOpenRequest;
  readonly responseType: typeof component_gripper_v1_gripper_pb.SetPercentOpenResponse;
};

type GripperServiceGetPercentOpen = {
  readonly methodName: string;
  readonly service: typeof GripperService;
  readonly requestStream: false;
  readonly responseStream: false;
  readonly requestType: typeof component_gripper_v1_gripper_pb.GetPercentOpenRequest;
  readonly responseType: typeof component_gripper_v1_gripper_pb.GetPercentOpenResponse;
};

type GripperServiceGetProperties = {
  readonly methodName: string;
  readonly service: typeof GripperService;
  readonly requestStream: false;
  readonly responseStream: false;
  readonly requestType: typeof component_gripper_v1_gripper_pb.GetPropertiesRequest;
  readonly responseType: typeof component_gripper_v1_gripper_pb.GetPropertiesResponse;
};

type GripperServiceDoCommand = {
  readonly methodName: string;
  readonly service: typeof GripperService;
  readonly requestStream: false;
  readonly responseStream: false;
  readonly requestType: typeof common_v1_common_pb.DoCommandRequest;
  readonly responseType: typeof common_v1_common_pb.DoCommandResponse;
};

type GripperServiceGetStatus = {
  readonly methodName: string;
  readonly service: typeof GripperService;
  readonly requestStream: false;
  readonly responseStream: false;
  readonly requestType: typeof common_v1_common_pb.GetStatusRequest;
  readonly responseType: typeof common_v1_common_pb.GetStatusResponse;
};

type GripperServiceGetGeometries = {
  readonly methodName: string;
  readonly service: typeof GripperService;
  readonly requestStream: false;
  readonly responseStream: false;
  readonly requestType: typeof common_v1_common_pb.GetGeometriesRequest;
  readonly responseType: typeof common_v1_common_pb.GetGeometriesResponse;
};

type GripperServiceGet3DModels = {
  readonly methodName: string;
  readonly service: typeof GripperService;
  readonly requestStream: false;
  readonly responseStream: false;
  readonly requestType: typeof common_v1_common_pb.Get3DModelsRequest;
  readonly responseType: typeof common_v1_common_pb.Get3DModelsResponse;
};

type GripperServiceGetKinematics = {
  readonly methodName: string;
  readonly service: typeof GripperService;
  readonly requestStream: false;
  readonly responseStream: false;
  readonly requestType: typeof common_v1_common_pb.GetKinematicsRequest;
  readonly responseType: typeof common_v1_common_pb.GetKinematicsResponse;
};

export class GripperService {
  static readonly serviceName: string;
  static readonly Open: GripperServiceOpen;
  static readonly Grab: GripperServiceGrab;
  static readonly Stop: GripperServiceStop;
  static readonly IsMoving: GripperServiceIsMoving;
  static readonly IsHoldingSomething: GripperServiceIsHoldingSomething;
  static readonly GetCurrentInputs: GripperServiceGetCurrentInputs;
  static readonly GoToInputs: GripperServiceGoToInputs;
  static readonly SetPercentOpen: GripperServiceSetPercentOpen;
  static readonly GetPercentOpen: GripperServiceGetPercentOpen;
  static readonly GetProperties: GripperServiceGetProperties;
  static readonly DoCommand: GripperServiceDoCommand;
  static readonly GetStatus: GripperServiceGetStatus;
  static readonly GetGeometries: GripperServiceGetGeometries;
  static readonly Get3DModels: GripperServiceGet3DModels;
  static readonly GetKinematics: GripperServiceGetKinematics;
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

export class GripperServiceClient {
  readonly serviceHost: string;

  constructor(serviceHost: string, options?: grpc.RpcOptions);
  open(
    requestMessage: component_gripper_v1_gripper_pb.OpenRequest,
    metadata: grpc.Metadata,
    callback: (error: ServiceError|null, responseMessage: component_gripper_v1_gripper_pb.OpenResponse|null) => void
  ): UnaryResponse;
  open(
    requestMessage: component_gripper_v1_gripper_pb.OpenRequest,
    callback: (error: ServiceError|null, responseMessage: component_gripper_v1_gripper_pb.OpenResponse|null) => void
  ): UnaryResponse;
  grab(
    requestMessage: component_gripper_v1_gripper_pb.GrabRequest,
    metadata: grpc.Metadata,
    callback: (error: ServiceError|null, responseMessage: component_gripper_v1_gripper_pb.GrabResponse|null) => void
  ): UnaryResponse;
  grab(
    requestMessage: component_gripper_v1_gripper_pb.GrabRequest,
    callback: (error: ServiceError|null, responseMessage: component_gripper_v1_gripper_pb.GrabResponse|null) => void
  ): UnaryResponse;
  stop(
    requestMessage: component_gripper_v1_gripper_pb.StopRequest,
    metadata: grpc.Metadata,
    callback: (error: ServiceError|null, responseMessage: component_gripper_v1_gripper_pb.StopResponse|null) => void
  ): UnaryResponse;
  stop(
    requestMessage: component_gripper_v1_gripper_pb.StopRequest,
    callback: (error: ServiceError|null, responseMessage: component_gripper_v1_gripper_pb.StopResponse|null) => void
  ): UnaryResponse;
  isMoving(
    requestMessage: component_gripper_v1_gripper_pb.IsMovingRequest,
    metadata: grpc.Metadata,
    callback: (error: ServiceError|null, responseMessage: component_gripper_v1_gripper_pb.IsMovingResponse|null) => void
  ): UnaryResponse;
  isMoving(
    requestMessage: component_gripper_v1_gripper_pb.IsMovingRequest,
    callback: (error: ServiceError|null, responseMessage: component_gripper_v1_gripper_pb.IsMovingResponse|null) => void
  ): UnaryResponse;
  isHoldingSomething(
    requestMessage: component_gripper_v1_gripper_pb.IsHoldingSomethingRequest,
    metadata: grpc.Metadata,
    callback: (error: ServiceError|null, responseMessage: component_gripper_v1_gripper_pb.IsHoldingSomethingResponse|null) => void
  ): UnaryResponse;
  isHoldingSomething(
    requestMessage: component_gripper_v1_gripper_pb.IsHoldingSomethingRequest,
    callback: (error: ServiceError|null, responseMessage: component_gripper_v1_gripper_pb.IsHoldingSomethingResponse|null) => void
  ): UnaryResponse;
  getCurrentInputs(
    requestMessage: component_gripper_v1_gripper_pb.GetCurrentInputsRequest,
    metadata: grpc.Metadata,
    callback: (error: ServiceError|null, responseMessage: component_gripper_v1_gripper_pb.GetCurrentInputsResponse|null) => void
  ): UnaryResponse;
  getCurrentInputs(
    requestMessage: component_gripper_v1_gripper_pb.GetCurrentInputsRequest,
    callback: (error: ServiceError|null, responseMessage: component_gripper_v1_gripper_pb.GetCurrentInputsResponse|null) => void
  ): UnaryResponse;
  goToInputs(
    requestMessage: component_gripper_v1_gripper_pb.GoToInputsRequest,
    metadata: grpc.Metadata,
    callback: (error: ServiceError|null, responseMessage: component_gripper_v1_gripper_pb.GoToInputsResponse|null) => void
  ): UnaryResponse;
  goToInputs(
    requestMessage: component_gripper_v1_gripper_pb.GoToInputsRequest,
    callback: (error: ServiceError|null, responseMessage: component_gripper_v1_gripper_pb.GoToInputsResponse|null) => void
  ): UnaryResponse;
  setPercentOpen(
    requestMessage: component_gripper_v1_gripper_pb.SetPercentOpenRequest,
    metadata: grpc.Metadata,
    callback: (error: ServiceError|null, responseMessage: component_gripper_v1_gripper_pb.SetPercentOpenResponse|null) => void
  ): UnaryResponse;
  setPercentOpen(
    requestMessage: component_gripper_v1_gripper_pb.SetPercentOpenRequest,
    callback: (error: ServiceError|null, responseMessage: component_gripper_v1_gripper_pb.SetPercentOpenResponse|null) => void
  ): UnaryResponse;
  getPercentOpen(
    requestMessage: component_gripper_v1_gripper_pb.GetPercentOpenRequest,
    metadata: grpc.Metadata,
    callback: (error: ServiceError|null, responseMessage: component_gripper_v1_gripper_pb.GetPercentOpenResponse|null) => void
  ): UnaryResponse;
  getPercentOpen(
    requestMessage: component_gripper_v1_gripper_pb.GetPercentOpenRequest,
    callback: (error: ServiceError|null, responseMessage: component_gripper_v1_gripper_pb.GetPercentOpenResponse|null) => void
  ): UnaryResponse;
  getProperties(
    requestMessage: component_gripper_v1_gripper_pb.GetPropertiesRequest,
    metadata: grpc.Metadata,
    callback: (error: ServiceError|null, responseMessage: component_gripper_v1_gripper_pb.GetPropertiesResponse|null) => void
  ): UnaryResponse;
  getProperties(
    requestMessage: component_gripper_v1_gripper_pb.GetPropertiesRequest,
    callback: (error: ServiceError|null, responseMessage: component_gripper_v1_gripper_pb.GetPropertiesResponse|null) => void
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
  getGeometries(
    requestMessage: common_v1_common_pb.GetGeometriesRequest,
    metadata: grpc.Metadata,
    callback: (error: ServiceError|null, responseMessage: common_v1_common_pb.GetGeometriesResponse|null) => void
  ): UnaryResponse;
  getGeometries(
    requestMessage: common_v1_common_pb.GetGeometriesRequest,
    callback: (error: ServiceError|null, responseMessage: common_v1_common_pb.GetGeometriesResponse|null) => void
  ): UnaryResponse;
  get3DModels(
    requestMessage: common_v1_common_pb.Get3DModelsRequest,
    metadata: grpc.Metadata,
    callback: (error: ServiceError|null, responseMessage: common_v1_common_pb.Get3DModelsResponse|null) => void
  ): UnaryResponse;
  get3DModels(
    requestMessage: common_v1_common_pb.Get3DModelsRequest,
    callback: (error: ServiceError|null, responseMessage: common_v1_common_pb.Get3DModelsResponse|null) => void
  ): UnaryResponse;
  getKinematics(
    requestMessage: common_v1_common_pb.GetKinematicsRequest,
    metadata: grpc.Metadata,
    callback: (error: ServiceError|null, responseMessage: common_v1_common_pb.GetKinematicsResponse|null) => void
  ): UnaryResponse;
  getKinematics(
    requestMessage: common_v1_common_pb.GetKinematicsRequest,
    callback: (error: ServiceError|null, responseMessage: common_v1_common_pb.GetKinematicsResponse|null) => void
  ): UnaryResponse;
}

