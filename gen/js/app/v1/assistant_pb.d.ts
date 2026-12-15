// package: viam.app.v1
// file: app/v1/assistant.proto

import * as jspb from "google-protobuf";
import * as google_protobuf_duration_pb from "google-protobuf/google/protobuf/duration_pb";
import * as google_protobuf_timestamp_pb from "google-protobuf/google/protobuf/timestamp_pb";

export class AssistantConversationContext extends jspb.Message {
  getOrganizationId(): string;
  setOrganizationId(value: string): void;

  getLocationId(): string;
  setLocationId(value: string): void;

  getRobotId(): string;
  setRobotId(value: string): void;

  getPartId(): string;
  setPartId(value: string): void;

  getFragmentId(): string;
  setFragmentId(value: string): void;

  getInlineModuleId(): string;
  setInlineModuleId(value: string): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): AssistantConversationContext.AsObject;
  static toObject(includeInstance: boolean, msg: AssistantConversationContext): AssistantConversationContext.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: AssistantConversationContext, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): AssistantConversationContext;
  static deserializeBinaryFromReader(message: AssistantConversationContext, reader: jspb.BinaryReader): AssistantConversationContext;
}

export namespace AssistantConversationContext {
  export type AsObject = {
    organizationId: string,
    locationId: string,
    robotId: string,
    partId: string,
    fragmentId: string,
    inlineModuleId: string,
  }
}

export class StreamAssistantTurnRequest extends jspb.Message {
  getConversationId(): string;
  setConversationId(value: string): void;

  hasContext(): boolean;
  clearContext(): void;
  getContext(): AssistantConversationContext | undefined;
  setContext(value?: AssistantConversationContext): void;

  hasUserMessage(): boolean;
  clearUserMessage(): void;
  getUserMessage(): string;
  setUserMessage(value: string): void;

  hasClientToolResult(): boolean;
  clearClientToolResult(): void;
  getClientToolResult(): AssistantClientToolResult | undefined;
  setClientToolResult(value?: AssistantClientToolResult): void;

  getModel(): string;
  setModel(value: string): void;

  clearClientToolsList(): void;
  getClientToolsList(): Array<AssistantClientToolDefinition>;
  setClientToolsList(value: Array<AssistantClientToolDefinition>): void;
  addClientTools(value?: AssistantClientToolDefinition, index?: number): AssistantClientToolDefinition;

  getClientInstructions(): string;
  setClientInstructions(value: string): void;

  getInputCase(): StreamAssistantTurnRequest.InputCase;
  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): StreamAssistantTurnRequest.AsObject;
  static toObject(includeInstance: boolean, msg: StreamAssistantTurnRequest): StreamAssistantTurnRequest.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: StreamAssistantTurnRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): StreamAssistantTurnRequest;
  static deserializeBinaryFromReader(message: StreamAssistantTurnRequest, reader: jspb.BinaryReader): StreamAssistantTurnRequest;
}

export namespace StreamAssistantTurnRequest {
  export type AsObject = {
    conversationId: string,
    context?: AssistantConversationContext.AsObject,
    userMessage: string,
    clientToolResult?: AssistantClientToolResult.AsObject,
    model: string,
    clientToolsList: Array<AssistantClientToolDefinition.AsObject>,
    clientInstructions: string,
  }

  export enum InputCase {
    INPUT_NOT_SET = 0,
    USER_MESSAGE = 3,
    CLIENT_TOOL_RESULT = 4,
  }
}

export class AssistantClientToolDefinition extends jspb.Message {
  getName(): string;
  setName(value: string): void;

  getDescription(): string;
  setDescription(value: string): void;

  getInputSchemaJson(): string;
  setInputSchemaJson(value: string): void;

  getTitle(): string;
  setTitle(value: string): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): AssistantClientToolDefinition.AsObject;
  static toObject(includeInstance: boolean, msg: AssistantClientToolDefinition): AssistantClientToolDefinition.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: AssistantClientToolDefinition, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): AssistantClientToolDefinition;
  static deserializeBinaryFromReader(message: AssistantClientToolDefinition, reader: jspb.BinaryReader): AssistantClientToolDefinition;
}

export namespace AssistantClientToolDefinition {
  export type AsObject = {
    name: string,
    description: string,
    inputSchemaJson: string,
    title: string,
  }
}

export class AssistantClientToolResult extends jspb.Message {
  getToolUseId(): string;
  setToolUseId(value: string): void;

  getContent(): string;
  setContent(value: string): void;

  getIsError(): boolean;
  setIsError(value: boolean): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): AssistantClientToolResult.AsObject;
  static toObject(includeInstance: boolean, msg: AssistantClientToolResult): AssistantClientToolResult.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: AssistantClientToolResult, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): AssistantClientToolResult;
  static deserializeBinaryFromReader(message: AssistantClientToolResult, reader: jspb.BinaryReader): AssistantClientToolResult;
}

export namespace AssistantClientToolResult {
  export type AsObject = {
    toolUseId: string,
    content: string,
    isError: boolean,
  }
}

export class StreamAssistantTurnResponse extends jspb.Message {
  hasConversation(): boolean;
  clearConversation(): void;
  getConversation(): AssistantConversationStarted | undefined;
  setConversation(value?: AssistantConversationStarted): void;

  hasTextDelta(): boolean;
  clearTextDelta(): void;
  getTextDelta(): AssistantTextDelta | undefined;
  setTextDelta(value?: AssistantTextDelta): void;

  hasToolStatus(): boolean;
  clearToolStatus(): void;
  getToolStatus(): AssistantToolStatus | undefined;
  setToolStatus(value?: AssistantToolStatus): void;

  hasClientTool(): boolean;
  clearClientTool(): void;
  getClientTool(): AssistantClientTool | undefined;
  setClientTool(value?: AssistantClientTool): void;

  hasComplete(): boolean;
  clearComplete(): void;
  getComplete(): AssistantTurnComplete | undefined;
  setComplete(value?: AssistantTurnComplete): void;

  hasUsage(): boolean;
  clearUsage(): void;
  getUsage(): AssistantTurnUsage | undefined;
  setUsage(value?: AssistantTurnUsage): void;

  hasToolResult(): boolean;
  clearToolResult(): void;
  getToolResult(): AssistantToolResult | undefined;
  setToolResult(value?: AssistantToolResult): void;

  getEventCase(): StreamAssistantTurnResponse.EventCase;
  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): StreamAssistantTurnResponse.AsObject;
  static toObject(includeInstance: boolean, msg: StreamAssistantTurnResponse): StreamAssistantTurnResponse.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: StreamAssistantTurnResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): StreamAssistantTurnResponse;
  static deserializeBinaryFromReader(message: StreamAssistantTurnResponse, reader: jspb.BinaryReader): StreamAssistantTurnResponse;
}

export namespace StreamAssistantTurnResponse {
  export type AsObject = {
    conversation?: AssistantConversationStarted.AsObject,
    textDelta?: AssistantTextDelta.AsObject,
    toolStatus?: AssistantToolStatus.AsObject,
    clientTool?: AssistantClientTool.AsObject,
    complete?: AssistantTurnComplete.AsObject,
    usage?: AssistantTurnUsage.AsObject,
    toolResult?: AssistantToolResult.AsObject,
  }

  export enum EventCase {
    EVENT_NOT_SET = 0,
    CONVERSATION = 1,
    TEXT_DELTA = 2,
    TOOL_STATUS = 3,
    CLIENT_TOOL = 4,
    COMPLETE = 5,
    USAGE = 6,
    TOOL_RESULT = 7,
  }
}

export class AssistantConversationStarted extends jspb.Message {
  getConversationId(): string;
  setConversationId(value: string): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): AssistantConversationStarted.AsObject;
  static toObject(includeInstance: boolean, msg: AssistantConversationStarted): AssistantConversationStarted.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: AssistantConversationStarted, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): AssistantConversationStarted;
  static deserializeBinaryFromReader(message: AssistantConversationStarted, reader: jspb.BinaryReader): AssistantConversationStarted;
}

export namespace AssistantConversationStarted {
  export type AsObject = {
    conversationId: string,
  }
}

export class AssistantTextDelta extends jspb.Message {
  getText(): string;
  setText(value: string): void;

  getBlockIndex(): number;
  setBlockIndex(value: number): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): AssistantTextDelta.AsObject;
  static toObject(includeInstance: boolean, msg: AssistantTextDelta): AssistantTextDelta.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: AssistantTextDelta, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): AssistantTextDelta;
  static deserializeBinaryFromReader(message: AssistantTextDelta, reader: jspb.BinaryReader): AssistantTextDelta;
}

export namespace AssistantTextDelta {
  export type AsObject = {
    text: string,
    blockIndex: number,
  }
}

export class AssistantToolStatus extends jspb.Message {
  getToolName(): string;
  setToolName(value: string): void;

  getLabel(): string;
  setLabel(value: string): void;

  getToolUseId(): string;
  setToolUseId(value: string): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): AssistantToolStatus.AsObject;
  static toObject(includeInstance: boolean, msg: AssistantToolStatus): AssistantToolStatus.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: AssistantToolStatus, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): AssistantToolStatus;
  static deserializeBinaryFromReader(message: AssistantToolStatus, reader: jspb.BinaryReader): AssistantToolStatus;
}

export namespace AssistantToolStatus {
  export type AsObject = {
    toolName: string,
    label: string,
    toolUseId: string,
  }
}

export class AssistantToolResult extends jspb.Message {
  getToolUseId(): string;
  setToolUseId(value: string): void;

  getToolName(): string;
  setToolName(value: string): void;

  getLabel(): string;
  setLabel(value: string): void;

  getInputJson(): string;
  setInputJson(value: string): void;

  getContent(): string;
  setContent(value: string): void;

  getTruncated(): boolean;
  setTruncated(value: boolean): void;

  getIsError(): boolean;
  setIsError(value: boolean): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): AssistantToolResult.AsObject;
  static toObject(includeInstance: boolean, msg: AssistantToolResult): AssistantToolResult.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: AssistantToolResult, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): AssistantToolResult;
  static deserializeBinaryFromReader(message: AssistantToolResult, reader: jspb.BinaryReader): AssistantToolResult;
}

export namespace AssistantToolResult {
  export type AsObject = {
    toolUseId: string,
    toolName: string,
    label: string,
    inputJson: string,
    content: string,
    truncated: boolean,
    isError: boolean,
  }
}

export class AssistantClientTool extends jspb.Message {
  getToolUseId(): string;
  setToolUseId(value: string): void;

  getName(): string;
  setName(value: string): void;

  getInputJson(): string;
  setInputJson(value: string): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): AssistantClientTool.AsObject;
  static toObject(includeInstance: boolean, msg: AssistantClientTool): AssistantClientTool.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: AssistantClientTool, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): AssistantClientTool;
  static deserializeBinaryFromReader(message: AssistantClientTool, reader: jspb.BinaryReader): AssistantClientTool;
}

export namespace AssistantClientTool {
  export type AsObject = {
    toolUseId: string,
    name: string,
    inputJson: string,
  }
}

export class AssistantTurnComplete extends jspb.Message {
  getStopReason(): AssistantStopReasonMap[keyof AssistantStopReasonMap];
  setStopReason(value: AssistantStopReasonMap[keyof AssistantStopReasonMap]): void;

  hasAnswerBlockIndex(): boolean;
  clearAnswerBlockIndex(): void;
  getAnswerBlockIndex(): number;
  setAnswerBlockIndex(value: number): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): AssistantTurnComplete.AsObject;
  static toObject(includeInstance: boolean, msg: AssistantTurnComplete): AssistantTurnComplete.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: AssistantTurnComplete, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): AssistantTurnComplete;
  static deserializeBinaryFromReader(message: AssistantTurnComplete, reader: jspb.BinaryReader): AssistantTurnComplete;
}

export namespace AssistantTurnComplete {
  export type AsObject = {
    stopReason: AssistantStopReasonMap[keyof AssistantStopReasonMap],
    answerBlockIndex: number,
  }
}

export class AssistantTurnUsage extends jspb.Message {
  getServedModel(): string;
  setServedModel(value: string): void;

  hasOrganizationMonthCostUsd(): boolean;
  clearOrganizationMonthCostUsd(): void;
  getOrganizationMonthCostUsd(): number;
  setOrganizationMonthCostUsd(value: number): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): AssistantTurnUsage.AsObject;
  static toObject(includeInstance: boolean, msg: AssistantTurnUsage): AssistantTurnUsage.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: AssistantTurnUsage, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): AssistantTurnUsage;
  static deserializeBinaryFromReader(message: AssistantTurnUsage, reader: jspb.BinaryReader): AssistantTurnUsage;
}

export namespace AssistantTurnUsage {
  export type AsObject = {
    servedModel: string,
    organizationMonthCostUsd: number,
  }
}

export class ListAssistantConversationsRequest extends jspb.Message {
  getOrganizationId(): string;
  setOrganizationId(value: string): void;

  getPageSize(): number;
  setPageSize(value: number): void;

  getPageToken(): string;
  setPageToken(value: string): void;

  getRobotId(): string;
  setRobotId(value: string): void;

  getFragmentId(): string;
  setFragmentId(value: string): void;

  getInlineModuleId(): string;
  setInlineModuleId(value: string): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): ListAssistantConversationsRequest.AsObject;
  static toObject(includeInstance: boolean, msg: ListAssistantConversationsRequest): ListAssistantConversationsRequest.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: ListAssistantConversationsRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): ListAssistantConversationsRequest;
  static deserializeBinaryFromReader(message: ListAssistantConversationsRequest, reader: jspb.BinaryReader): ListAssistantConversationsRequest;
}

export namespace ListAssistantConversationsRequest {
  export type AsObject = {
    organizationId: string,
    pageSize: number,
    pageToken: string,
    robotId: string,
    fragmentId: string,
    inlineModuleId: string,
  }
}

export class AssistantConversationListItem extends jspb.Message {
  getConversationId(): string;
  setConversationId(value: string): void;

  getTitle(): string;
  setTitle(value: string): void;

  hasUpdatedAt(): boolean;
  clearUpdatedAt(): void;
  getUpdatedAt(): google_protobuf_timestamp_pb.Timestamp | undefined;
  setUpdatedAt(value?: google_protobuf_timestamp_pb.Timestamp): void;

  getRunning(): boolean;
  setRunning(value: boolean): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): AssistantConversationListItem.AsObject;
  static toObject(includeInstance: boolean, msg: AssistantConversationListItem): AssistantConversationListItem.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: AssistantConversationListItem, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): AssistantConversationListItem;
  static deserializeBinaryFromReader(message: AssistantConversationListItem, reader: jspb.BinaryReader): AssistantConversationListItem;
}

export namespace AssistantConversationListItem {
  export type AsObject = {
    conversationId: string,
    title: string,
    updatedAt?: google_protobuf_timestamp_pb.Timestamp.AsObject,
    running: boolean,
  }
}

export class ListAssistantConversationsResponse extends jspb.Message {
  clearConversationsList(): void;
  getConversationsList(): Array<AssistantConversationListItem>;
  setConversationsList(value: Array<AssistantConversationListItem>): void;
  addConversations(value?: AssistantConversationListItem, index?: number): AssistantConversationListItem;

  getNextPageToken(): string;
  setNextPageToken(value: string): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): ListAssistantConversationsResponse.AsObject;
  static toObject(includeInstance: boolean, msg: ListAssistantConversationsResponse): ListAssistantConversationsResponse.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: ListAssistantConversationsResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): ListAssistantConversationsResponse;
  static deserializeBinaryFromReader(message: ListAssistantConversationsResponse, reader: jspb.BinaryReader): ListAssistantConversationsResponse;
}

export namespace ListAssistantConversationsResponse {
  export type AsObject = {
    conversationsList: Array<AssistantConversationListItem.AsObject>,
    nextPageToken: string,
  }
}

export class StopAssistantTurnRequest extends jspb.Message {
  getConversationId(): string;
  setConversationId(value: string): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): StopAssistantTurnRequest.AsObject;
  static toObject(includeInstance: boolean, msg: StopAssistantTurnRequest): StopAssistantTurnRequest.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: StopAssistantTurnRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): StopAssistantTurnRequest;
  static deserializeBinaryFromReader(message: StopAssistantTurnRequest, reader: jspb.BinaryReader): StopAssistantTurnRequest;
}

export namespace StopAssistantTurnRequest {
  export type AsObject = {
    conversationId: string,
  }
}

export class StopAssistantTurnResponse extends jspb.Message {
  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): StopAssistantTurnResponse.AsObject;
  static toObject(includeInstance: boolean, msg: StopAssistantTurnResponse): StopAssistantTurnResponse.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: StopAssistantTurnResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): StopAssistantTurnResponse;
  static deserializeBinaryFromReader(message: StopAssistantTurnResponse, reader: jspb.BinaryReader): StopAssistantTurnResponse;
}

export namespace StopAssistantTurnResponse {
  export type AsObject = {
  }
}

export class GetAssistantConversationRequest extends jspb.Message {
  getConversationId(): string;
  setConversationId(value: string): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): GetAssistantConversationRequest.AsObject;
  static toObject(includeInstance: boolean, msg: GetAssistantConversationRequest): GetAssistantConversationRequest.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: GetAssistantConversationRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): GetAssistantConversationRequest;
  static deserializeBinaryFromReader(message: GetAssistantConversationRequest, reader: jspb.BinaryReader): GetAssistantConversationRequest;
}

export namespace GetAssistantConversationRequest {
  export type AsObject = {
    conversationId: string,
  }
}

export class AssistantTranscriptMessage extends jspb.Message {
  getRole(): AssistantMessageRoleMap[keyof AssistantMessageRoleMap];
  setRole(value: AssistantMessageRoleMap[keyof AssistantMessageRoleMap]): void;

  getText(): string;
  setText(value: string): void;

  hasCreatedAt(): boolean;
  clearCreatedAt(): void;
  getCreatedAt(): google_protobuf_timestamp_pb.Timestamp | undefined;
  setCreatedAt(value?: google_protobuf_timestamp_pb.Timestamp): void;

  clearStepsList(): void;
  getStepsList(): Array<AssistantTranscriptStep>;
  setStepsList(value: Array<AssistantTranscriptStep>): void;
  addSteps(value?: AssistantTranscriptStep, index?: number): AssistantTranscriptStep;

  hasWorkedFor(): boolean;
  clearWorkedFor(): void;
  getWorkedFor(): google_protobuf_duration_pb.Duration | undefined;
  setWorkedFor(value?: google_protobuf_duration_pb.Duration): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): AssistantTranscriptMessage.AsObject;
  static toObject(includeInstance: boolean, msg: AssistantTranscriptMessage): AssistantTranscriptMessage.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: AssistantTranscriptMessage, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): AssistantTranscriptMessage;
  static deserializeBinaryFromReader(message: AssistantTranscriptMessage, reader: jspb.BinaryReader): AssistantTranscriptMessage;
}

export namespace AssistantTranscriptMessage {
  export type AsObject = {
    role: AssistantMessageRoleMap[keyof AssistantMessageRoleMap],
    text: string,
    createdAt?: google_protobuf_timestamp_pb.Timestamp.AsObject,
    stepsList: Array<AssistantTranscriptStep.AsObject>,
    workedFor?: google_protobuf_duration_pb.Duration.AsObject,
  }
}

export class AssistantTranscriptStep extends jspb.Message {
  hasNarration(): boolean;
  clearNarration(): void;
  getNarration(): string;
  setNarration(value: string): void;

  hasTool(): boolean;
  clearTool(): void;
  getTool(): AssistantToolStatus | undefined;
  setTool(value?: AssistantToolStatus): void;

  hasToolResult(): boolean;
  clearToolResult(): void;
  getToolResult(): AssistantToolResult | undefined;
  setToolResult(value?: AssistantToolResult): void;

  getStepCase(): AssistantTranscriptStep.StepCase;
  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): AssistantTranscriptStep.AsObject;
  static toObject(includeInstance: boolean, msg: AssistantTranscriptStep): AssistantTranscriptStep.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: AssistantTranscriptStep, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): AssistantTranscriptStep;
  static deserializeBinaryFromReader(message: AssistantTranscriptStep, reader: jspb.BinaryReader): AssistantTranscriptStep;
}

export namespace AssistantTranscriptStep {
  export type AsObject = {
    narration: string,
    tool?: AssistantToolStatus.AsObject,
    toolResult?: AssistantToolResult.AsObject,
  }

  export enum StepCase {
    STEP_NOT_SET = 0,
    NARRATION = 1,
    TOOL = 2,
    TOOL_RESULT = 3,
  }
}

export class GetAssistantConversationResponse extends jspb.Message {
  clearMessagesList(): void;
  getMessagesList(): Array<AssistantTranscriptMessage>;
  setMessagesList(value: Array<AssistantTranscriptMessage>): void;
  addMessages(value?: AssistantTranscriptMessage, index?: number): AssistantTranscriptMessage;

  hasOpenClientTool(): boolean;
  clearOpenClientTool(): void;
  getOpenClientTool(): AssistantClientTool | undefined;
  setOpenClientTool(value?: AssistantClientTool): void;

  hasContext(): boolean;
  clearContext(): void;
  getContext(): AssistantConversationContext | undefined;
  setContext(value?: AssistantConversationContext): void;

  getModel(): string;
  setModel(value: string): void;

  getRunning(): boolean;
  setRunning(value: boolean): void;

  getStopReason(): AssistantStopReasonMap[keyof AssistantStopReasonMap];
  setStopReason(value: AssistantStopReasonMap[keyof AssistantStopReasonMap]): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): GetAssistantConversationResponse.AsObject;
  static toObject(includeInstance: boolean, msg: GetAssistantConversationResponse): GetAssistantConversationResponse.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: GetAssistantConversationResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): GetAssistantConversationResponse;
  static deserializeBinaryFromReader(message: GetAssistantConversationResponse, reader: jspb.BinaryReader): GetAssistantConversationResponse;
}

export namespace GetAssistantConversationResponse {
  export type AsObject = {
    messagesList: Array<AssistantTranscriptMessage.AsObject>,
    openClientTool?: AssistantClientTool.AsObject,
    context?: AssistantConversationContext.AsObject,
    model: string,
    running: boolean,
    stopReason: AssistantStopReasonMap[keyof AssistantStopReasonMap],
  }
}

export class ListAssistantModelsRequest extends jspb.Message {
  getOrganizationId(): string;
  setOrganizationId(value: string): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): ListAssistantModelsRequest.AsObject;
  static toObject(includeInstance: boolean, msg: ListAssistantModelsRequest): ListAssistantModelsRequest.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: ListAssistantModelsRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): ListAssistantModelsRequest;
  static deserializeBinaryFromReader(message: ListAssistantModelsRequest, reader: jspb.BinaryReader): ListAssistantModelsRequest;
}

export namespace ListAssistantModelsRequest {
  export type AsObject = {
    organizationId: string,
  }
}

export class AssistantModel extends jspb.Message {
  getId(): string;
  setId(value: string): void;

  getLabel(): string;
  setLabel(value: string): void;

  getDescription(): string;
  setDescription(value: string): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): AssistantModel.AsObject;
  static toObject(includeInstance: boolean, msg: AssistantModel): AssistantModel.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: AssistantModel, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): AssistantModel;
  static deserializeBinaryFromReader(message: AssistantModel, reader: jspb.BinaryReader): AssistantModel;
}

export namespace AssistantModel {
  export type AsObject = {
    id: string,
    label: string,
    description: string,
  }
}

export class ListAssistantModelsResponse extends jspb.Message {
  clearModelsList(): void;
  getModelsList(): Array<AssistantModel>;
  setModelsList(value: Array<AssistantModel>): void;
  addModels(value?: AssistantModel, index?: number): AssistantModel;

  getDefaultModel(): string;
  setDefaultModel(value: string): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): ListAssistantModelsResponse.AsObject;
  static toObject(includeInstance: boolean, msg: ListAssistantModelsResponse): ListAssistantModelsResponse.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: ListAssistantModelsResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): ListAssistantModelsResponse;
  static deserializeBinaryFromReader(message: ListAssistantModelsResponse, reader: jspb.BinaryReader): ListAssistantModelsResponse;
}

export namespace ListAssistantModelsResponse {
  export type AsObject = {
    modelsList: Array<AssistantModel.AsObject>,
    defaultModel: string,
  }
}

export class SubmitAssistantFeedbackRequest extends jspb.Message {
  getConversationId(): string;
  setConversationId(value: string): void;

  getGrade(): AssistantFeedbackGradeMap[keyof AssistantFeedbackGradeMap];
  setGrade(value: AssistantFeedbackGradeMap[keyof AssistantFeedbackGradeMap]): void;

  getComment(): string;
  setComment(value: string): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): SubmitAssistantFeedbackRequest.AsObject;
  static toObject(includeInstance: boolean, msg: SubmitAssistantFeedbackRequest): SubmitAssistantFeedbackRequest.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: SubmitAssistantFeedbackRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): SubmitAssistantFeedbackRequest;
  static deserializeBinaryFromReader(message: SubmitAssistantFeedbackRequest, reader: jspb.BinaryReader): SubmitAssistantFeedbackRequest;
}

export namespace SubmitAssistantFeedbackRequest {
  export type AsObject = {
    conversationId: string,
    grade: AssistantFeedbackGradeMap[keyof AssistantFeedbackGradeMap],
    comment: string,
  }
}

export class SubmitAssistantFeedbackResponse extends jspb.Message {
  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): SubmitAssistantFeedbackResponse.AsObject;
  static toObject(includeInstance: boolean, msg: SubmitAssistantFeedbackResponse): SubmitAssistantFeedbackResponse.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: SubmitAssistantFeedbackResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): SubmitAssistantFeedbackResponse;
  static deserializeBinaryFromReader(message: SubmitAssistantFeedbackResponse, reader: jspb.BinaryReader): SubmitAssistantFeedbackResponse;
}

export namespace SubmitAssistantFeedbackResponse {
  export type AsObject = {
  }
}

export class GetAssistantUsageRequest extends jspb.Message {
  hasContext(): boolean;
  clearContext(): void;
  getContext(): AssistantConversationContext | undefined;
  setContext(value?: AssistantConversationContext): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): GetAssistantUsageRequest.AsObject;
  static toObject(includeInstance: boolean, msg: GetAssistantUsageRequest): GetAssistantUsageRequest.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: GetAssistantUsageRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): GetAssistantUsageRequest;
  static deserializeBinaryFromReader(message: GetAssistantUsageRequest, reader: jspb.BinaryReader): GetAssistantUsageRequest;
}

export namespace GetAssistantUsageRequest {
  export type AsObject = {
    context?: AssistantConversationContext.AsObject,
  }
}

export class GetAssistantUsageResponse extends jspb.Message {
  hasOrganizationMonthCostUsd(): boolean;
  clearOrganizationMonthCostUsd(): void;
  getOrganizationMonthCostUsd(): number;
  setOrganizationMonthCostUsd(value: number): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): GetAssistantUsageResponse.AsObject;
  static toObject(includeInstance: boolean, msg: GetAssistantUsageResponse): GetAssistantUsageResponse.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: GetAssistantUsageResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): GetAssistantUsageResponse;
  static deserializeBinaryFromReader(message: GetAssistantUsageResponse, reader: jspb.BinaryReader): GetAssistantUsageResponse;
}

export namespace GetAssistantUsageResponse {
  export type AsObject = {
    organizationMonthCostUsd: number,
  }
}

export class AssistantError extends jspb.Message {
  getReason(): AssistantErrorReasonMap[keyof AssistantErrorReasonMap];
  setReason(value: AssistantErrorReasonMap[keyof AssistantErrorReasonMap]): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): AssistantError.AsObject;
  static toObject(includeInstance: boolean, msg: AssistantError): AssistantError.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: AssistantError, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): AssistantError;
  static deserializeBinaryFromReader(message: AssistantError, reader: jspb.BinaryReader): AssistantError;
}

export namespace AssistantError {
  export type AsObject = {
    reason: AssistantErrorReasonMap[keyof AssistantErrorReasonMap],
  }
}

export interface AssistantStopReasonMap {
  ASSISTANT_STOP_REASON_UNSPECIFIED: 0;
  ASSISTANT_STOP_REASON_END_TURN: 1;
  ASSISTANT_STOP_REASON_MAX_TOKENS: 2;
  ASSISTANT_STOP_REASON_CONTEXT_WINDOW_EXCEEDED: 3;
  ASSISTANT_STOP_REASON_STOPPED: 4;
}

export const AssistantStopReason: AssistantStopReasonMap;

export interface AssistantMessageRoleMap {
  ASSISTANT_MESSAGE_ROLE_UNSPECIFIED: 0;
  ASSISTANT_MESSAGE_ROLE_USER: 1;
  ASSISTANT_MESSAGE_ROLE_ASSISTANT: 2;
}

export const AssistantMessageRole: AssistantMessageRoleMap;

export interface AssistantFeedbackGradeMap {
  ASSISTANT_FEEDBACK_GRADE_UNSPECIFIED: 0;
  ASSISTANT_FEEDBACK_GRADE_POSITIVE: 1;
  ASSISTANT_FEEDBACK_GRADE_NEGATIVE: 2;
}

export const AssistantFeedbackGrade: AssistantFeedbackGradeMap;

export interface AssistantErrorReasonMap {
  ASSISTANT_ERROR_REASON_UNSPECIFIED: 0;
  ASSISTANT_ERROR_REASON_CONVERSATION_TOO_LONG: 1;
  ASSISTANT_ERROR_REASON_TURN_RUNNING: 2;
  ASSISTANT_ERROR_REASON_CONVERSATION_CHANGED: 3;
  ASSISTANT_ERROR_REASON_TURN_FAILED: 4;
  ASSISTANT_ERROR_REASON_ASSISTANT_UNAVAILABLE: 5;
  ASSISTANT_ERROR_REASON_NO_BILLING_ORGANIZATION: 6;
  ASSISTANT_ERROR_REASON_UNKNOWN_MODEL: 7;
  ASSISTANT_ERROR_REASON_NO_CLIENT_TOOL_WAITING: 8;
  ASSISTANT_ERROR_REASON_EMPTY_INPUT: 9;
  ASSISTANT_ERROR_REASON_INVALID_CLIENT_TOOLS: 10;
}

export const AssistantErrorReason: AssistantErrorReasonMap;

