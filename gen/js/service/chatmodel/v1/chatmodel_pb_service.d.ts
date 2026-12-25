// package: viam.service.chatmodel.v1
// file: service/chatmodel/v1/chatmodel.proto

import * as service_chatmodel_v1_chatmodel_pb from "../../../service/chatmodel/v1/chatmodel_pb";
import * as common_v1_common_pb from "../../../common/v1/common_pb";
import {grpc} from "@improbable-eng/grpc-web";

type ChatModelServiceChat = {
  readonly methodName: string;
  readonly service: typeof ChatModelService;
  readonly requestStream: false;
  readonly responseStream: true;
  readonly requestType: typeof service_chatmodel_v1_chatmodel_pb.ChatRequest;
  readonly responseType: typeof service_chatmodel_v1_chatmodel_pb.ChatResponse;
};

type ChatModelServiceListModels = {
  readonly methodName: string;
  readonly service: typeof ChatModelService;
  readonly requestStream: false;
  readonly responseStream: false;
  readonly requestType: typeof service_chatmodel_v1_chatmodel_pb.ListModelsRequest;
  readonly responseType: typeof service_chatmodel_v1_chatmodel_pb.ListModelsResponse;
};

type ChatModelServiceCountTokens = {
  readonly methodName: string;
  readonly service: typeof ChatModelService;
  readonly requestStream: false;
  readonly responseStream: false;
  readonly requestType: typeof service_chatmodel_v1_chatmodel_pb.CountTokensRequest;
  readonly responseType: typeof service_chatmodel_v1_chatmodel_pb.CountTokensResponse;
};

type ChatModelServiceEmbed = {
  readonly methodName: string;
  readonly service: typeof ChatModelService;
  readonly requestStream: false;
  readonly responseStream: false;
  readonly requestType: typeof service_chatmodel_v1_chatmodel_pb.EmbedRequest;
  readonly responseType: typeof service_chatmodel_v1_chatmodel_pb.EmbedResponse;
};

type ChatModelServiceLoadAdapter = {
  readonly methodName: string;
  readonly service: typeof ChatModelService;
  readonly requestStream: false;
  readonly responseStream: false;
  readonly requestType: typeof service_chatmodel_v1_chatmodel_pb.LoadAdapterRequest;
  readonly responseType: typeof service_chatmodel_v1_chatmodel_pb.LoadAdapterResponse;
};

type ChatModelServiceUnloadAdapter = {
  readonly methodName: string;
  readonly service: typeof ChatModelService;
  readonly requestStream: false;
  readonly responseStream: false;
  readonly requestType: typeof service_chatmodel_v1_chatmodel_pb.UnloadAdapterRequest;
  readonly responseType: typeof service_chatmodel_v1_chatmodel_pb.UnloadAdapterResponse;
};

type ChatModelServiceDoCommand = {
  readonly methodName: string;
  readonly service: typeof ChatModelService;
  readonly requestStream: false;
  readonly responseStream: false;
  readonly requestType: typeof common_v1_common_pb.DoCommandRequest;
  readonly responseType: typeof common_v1_common_pb.DoCommandResponse;
};

type ChatModelServiceGetStatus = {
  readonly methodName: string;
  readonly service: typeof ChatModelService;
  readonly requestStream: false;
  readonly responseStream: false;
  readonly requestType: typeof common_v1_common_pb.GetStatusRequest;
  readonly responseType: typeof common_v1_common_pb.GetStatusResponse;
};

export class ChatModelService {
  static readonly serviceName: string;
  static readonly Chat: ChatModelServiceChat;
  static readonly ListModels: ChatModelServiceListModels;
  static readonly CountTokens: ChatModelServiceCountTokens;
  static readonly Embed: ChatModelServiceEmbed;
  static readonly LoadAdapter: ChatModelServiceLoadAdapter;
  static readonly UnloadAdapter: ChatModelServiceUnloadAdapter;
  static readonly DoCommand: ChatModelServiceDoCommand;
  static readonly GetStatus: ChatModelServiceGetStatus;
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

export class ChatModelServiceClient {
  readonly serviceHost: string;

  constructor(serviceHost: string, options?: grpc.RpcOptions);
  chat(requestMessage: service_chatmodel_v1_chatmodel_pb.ChatRequest, metadata?: grpc.Metadata): ResponseStream<service_chatmodel_v1_chatmodel_pb.ChatResponse>;
  listModels(
    requestMessage: service_chatmodel_v1_chatmodel_pb.ListModelsRequest,
    metadata: grpc.Metadata,
    callback: (error: ServiceError|null, responseMessage: service_chatmodel_v1_chatmodel_pb.ListModelsResponse|null) => void
  ): UnaryResponse;
  listModels(
    requestMessage: service_chatmodel_v1_chatmodel_pb.ListModelsRequest,
    callback: (error: ServiceError|null, responseMessage: service_chatmodel_v1_chatmodel_pb.ListModelsResponse|null) => void
  ): UnaryResponse;
  countTokens(
    requestMessage: service_chatmodel_v1_chatmodel_pb.CountTokensRequest,
    metadata: grpc.Metadata,
    callback: (error: ServiceError|null, responseMessage: service_chatmodel_v1_chatmodel_pb.CountTokensResponse|null) => void
  ): UnaryResponse;
  countTokens(
    requestMessage: service_chatmodel_v1_chatmodel_pb.CountTokensRequest,
    callback: (error: ServiceError|null, responseMessage: service_chatmodel_v1_chatmodel_pb.CountTokensResponse|null) => void
  ): UnaryResponse;
  embed(
    requestMessage: service_chatmodel_v1_chatmodel_pb.EmbedRequest,
    metadata: grpc.Metadata,
    callback: (error: ServiceError|null, responseMessage: service_chatmodel_v1_chatmodel_pb.EmbedResponse|null) => void
  ): UnaryResponse;
  embed(
    requestMessage: service_chatmodel_v1_chatmodel_pb.EmbedRequest,
    callback: (error: ServiceError|null, responseMessage: service_chatmodel_v1_chatmodel_pb.EmbedResponse|null) => void
  ): UnaryResponse;
  loadAdapter(
    requestMessage: service_chatmodel_v1_chatmodel_pb.LoadAdapterRequest,
    metadata: grpc.Metadata,
    callback: (error: ServiceError|null, responseMessage: service_chatmodel_v1_chatmodel_pb.LoadAdapterResponse|null) => void
  ): UnaryResponse;
  loadAdapter(
    requestMessage: service_chatmodel_v1_chatmodel_pb.LoadAdapterRequest,
    callback: (error: ServiceError|null, responseMessage: service_chatmodel_v1_chatmodel_pb.LoadAdapterResponse|null) => void
  ): UnaryResponse;
  unloadAdapter(
    requestMessage: service_chatmodel_v1_chatmodel_pb.UnloadAdapterRequest,
    metadata: grpc.Metadata,
    callback: (error: ServiceError|null, responseMessage: service_chatmodel_v1_chatmodel_pb.UnloadAdapterResponse|null) => void
  ): UnaryResponse;
  unloadAdapter(
    requestMessage: service_chatmodel_v1_chatmodel_pb.UnloadAdapterRequest,
    callback: (error: ServiceError|null, responseMessage: service_chatmodel_v1_chatmodel_pb.UnloadAdapterResponse|null) => void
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

