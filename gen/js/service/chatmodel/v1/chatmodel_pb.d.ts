// package: viam.service.chatmodel.v1
// file: service/chatmodel/v1/chatmodel.proto

import * as jspb from "google-protobuf";
import * as common_v1_common_pb from "../../../common/v1/common_pb";
import * as google_api_annotations_pb from "../../../google/api/annotations_pb";
import * as google_protobuf_struct_pb from "google-protobuf/google/protobuf/struct_pb";

export class Image extends jspb.Message {
  getData(): Uint8Array | string;
  getData_asU8(): Uint8Array;
  getData_asB64(): string;
  setData(value: Uint8Array | string): void;

  getMimeType(): string;
  setMimeType(value: string): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): Image.AsObject;
  static toObject(includeInstance: boolean, msg: Image): Image.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: Image, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): Image;
  static deserializeBinaryFromReader(message: Image, reader: jspb.BinaryReader): Image;
}

export namespace Image {
  export type AsObject = {
    data: Uint8Array | string,
    mimeType: string,
  }
}

export class Audio extends jspb.Message {
  getData(): Uint8Array | string;
  getData_asU8(): Uint8Array;
  getData_asB64(): string;
  setData(value: Uint8Array | string): void;

  getMimeType(): string;
  setMimeType(value: string): void;

  getTranscript(): string;
  setTranscript(value: string): void;

  hasAudioInfo(): boolean;
  clearAudioInfo(): void;
  getAudioInfo(): common_v1_common_pb.AudioInfo | undefined;
  setAudioInfo(value?: common_v1_common_pb.AudioInfo): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): Audio.AsObject;
  static toObject(includeInstance: boolean, msg: Audio): Audio.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: Audio, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): Audio;
  static deserializeBinaryFromReader(message: Audio, reader: jspb.BinaryReader): Audio;
}

export namespace Audio {
  export type AsObject = {
    data: Uint8Array | string,
    mimeType: string,
    transcript: string,
    audioInfo?: common_v1_common_pb.AudioInfo.AsObject,
  }
}

export class ContentPart extends jspb.Message {
  hasText(): boolean;
  clearText(): void;
  getText(): string;
  setText(value: string): void;

  hasImage(): boolean;
  clearImage(): void;
  getImage(): Image | undefined;
  setImage(value?: Image): void;

  hasAudio(): boolean;
  clearAudio(): void;
  getAudio(): Audio | undefined;
  setAudio(value?: Audio): void;

  getPartCase(): ContentPart.PartCase;
  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): ContentPart.AsObject;
  static toObject(includeInstance: boolean, msg: ContentPart): ContentPart.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: ContentPart, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): ContentPart;
  static deserializeBinaryFromReader(message: ContentPart, reader: jspb.BinaryReader): ContentPart;
}

export namespace ContentPart {
  export type AsObject = {
    text: string,
    image?: Image.AsObject,
    audio?: Audio.AsObject,
  }

  export enum PartCase {
    PART_NOT_SET = 0,
    TEXT = 1,
    IMAGE = 2,
    AUDIO = 3,
  }
}

export class ToolCall extends jspb.Message {
  getId(): string;
  setId(value: string): void;

  getName(): string;
  setName(value: string): void;

  getArguments(): string;
  setArguments(value: string): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): ToolCall.AsObject;
  static toObject(includeInstance: boolean, msg: ToolCall): ToolCall.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: ToolCall, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): ToolCall;
  static deserializeBinaryFromReader(message: ToolCall, reader: jspb.BinaryReader): ToolCall;
}

export namespace ToolCall {
  export type AsObject = {
    id: string,
    name: string,
    arguments: string,
  }
}

export class Message extends jspb.Message {
  getRole(): RoleMap[keyof RoleMap];
  setRole(value: RoleMap[keyof RoleMap]): void;

  clearContentList(): void;
  getContentList(): Array<ContentPart>;
  setContentList(value: Array<ContentPart>): void;
  addContent(value?: ContentPart, index?: number): ContentPart;

  clearToolCallsList(): void;
  getToolCallsList(): Array<ToolCall>;
  setToolCallsList(value: Array<ToolCall>): void;
  addToolCalls(value?: ToolCall, index?: number): ToolCall;

  getToolCallId(): string;
  setToolCallId(value: string): void;

  getName(): string;
  setName(value: string): void;

  getReasoning(): string;
  setReasoning(value: string): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): Message.AsObject;
  static toObject(includeInstance: boolean, msg: Message): Message.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: Message, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): Message;
  static deserializeBinaryFromReader(message: Message, reader: jspb.BinaryReader): Message;
}

export namespace Message {
  export type AsObject = {
    role: RoleMap[keyof RoleMap],
    contentList: Array<ContentPart.AsObject>,
    toolCallsList: Array<ToolCall.AsObject>,
    toolCallId: string,
    name: string,
    reasoning: string,
  }
}

export class Tool extends jspb.Message {
  getName(): string;
  setName(value: string): void;

  getDescription(): string;
  setDescription(value: string): void;

  hasParameters(): boolean;
  clearParameters(): void;
  getParameters(): google_protobuf_struct_pb.Struct | undefined;
  setParameters(value?: google_protobuf_struct_pb.Struct): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): Tool.AsObject;
  static toObject(includeInstance: boolean, msg: Tool): Tool.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: Tool, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): Tool;
  static deserializeBinaryFromReader(message: Tool, reader: jspb.BinaryReader): Tool;
}

export namespace Tool {
  export type AsObject = {
    name: string,
    description: string,
    parameters?: google_protobuf_struct_pb.Struct.AsObject,
  }
}

export class ToolChoice extends jspb.Message {
  hasMode(): boolean;
  clearMode(): void;
  getMode(): ToolChoiceModeMap[keyof ToolChoiceModeMap];
  setMode(value: ToolChoiceModeMap[keyof ToolChoiceModeMap]): void;

  hasToolName(): boolean;
  clearToolName(): void;
  getToolName(): string;
  setToolName(value: string): void;

  getChoiceCase(): ToolChoice.ChoiceCase;
  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): ToolChoice.AsObject;
  static toObject(includeInstance: boolean, msg: ToolChoice): ToolChoice.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: ToolChoice, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): ToolChoice;
  static deserializeBinaryFromReader(message: ToolChoice, reader: jspb.BinaryReader): ToolChoice;
}

export namespace ToolChoice {
  export type AsObject = {
    mode: ToolChoiceModeMap[keyof ToolChoiceModeMap],
    toolName: string,
  }

  export enum ChoiceCase {
    CHOICE_NOT_SET = 0,
    MODE = 1,
    TOOL_NAME = 2,
  }
}

export class SamplingParams extends jspb.Message {
  hasTemperature(): boolean;
  clearTemperature(): void;
  getTemperature(): number;
  setTemperature(value: number): void;

  hasTopP(): boolean;
  clearTopP(): void;
  getTopP(): number;
  setTopP(value: number): void;

  hasTopK(): boolean;
  clearTopK(): void;
  getTopK(): number;
  setTopK(value: number): void;

  hasMaxTokens(): boolean;
  clearMaxTokens(): void;
  getMaxTokens(): number;
  setMaxTokens(value: number): void;

  clearStopList(): void;
  getStopList(): Array<string>;
  setStopList(value: Array<string>): void;
  addStop(value: string, index?: number): string;

  hasSeed(): boolean;
  clearSeed(): void;
  getSeed(): number;
  setSeed(value: number): void;

  hasPresencePenalty(): boolean;
  clearPresencePenalty(): void;
  getPresencePenalty(): number;
  setPresencePenalty(value: number): void;

  hasFrequencyPenalty(): boolean;
  clearFrequencyPenalty(): void;
  getFrequencyPenalty(): number;
  setFrequencyPenalty(value: number): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): SamplingParams.AsObject;
  static toObject(includeInstance: boolean, msg: SamplingParams): SamplingParams.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: SamplingParams, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): SamplingParams;
  static deserializeBinaryFromReader(message: SamplingParams, reader: jspb.BinaryReader): SamplingParams;
}

export namespace SamplingParams {
  export type AsObject = {
    temperature: number,
    topP: number,
    topK: number,
    maxTokens: number,
    stopList: Array<string>,
    seed: number,
    presencePenalty: number,
    frequencyPenalty: number,
  }
}

export class ReasoningParams extends jspb.Message {
  hasEnabled(): boolean;
  clearEnabled(): void;
  getEnabled(): boolean;
  setEnabled(value: boolean): void;

  getEffort(): ReasoningEffortMap[keyof ReasoningEffortMap];
  setEffort(value: ReasoningEffortMap[keyof ReasoningEffortMap]): void;

  hasBudgetTokens(): boolean;
  clearBudgetTokens(): void;
  getBudgetTokens(): number;
  setBudgetTokens(value: number): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): ReasoningParams.AsObject;
  static toObject(includeInstance: boolean, msg: ReasoningParams): ReasoningParams.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: ReasoningParams, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): ReasoningParams;
  static deserializeBinaryFromReader(message: ReasoningParams, reader: jspb.BinaryReader): ReasoningParams;
}

export namespace ReasoningParams {
  export type AsObject = {
    enabled: boolean,
    effort: ReasoningEffortMap[keyof ReasoningEffortMap],
    budgetTokens: number,
  }
}

export class AudioOutputParams extends jspb.Message {
  getVoice(): string;
  setVoice(value: string): void;

  getMimeType(): string;
  setMimeType(value: string): void;

  hasAudioInfo(): boolean;
  clearAudioInfo(): void;
  getAudioInfo(): common_v1_common_pb.AudioInfo | undefined;
  setAudioInfo(value?: common_v1_common_pb.AudioInfo): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): AudioOutputParams.AsObject;
  static toObject(includeInstance: boolean, msg: AudioOutputParams): AudioOutputParams.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: AudioOutputParams, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): AudioOutputParams;
  static deserializeBinaryFromReader(message: AudioOutputParams, reader: jspb.BinaryReader): AudioOutputParams;
}

export namespace AudioOutputParams {
  export type AsObject = {
    voice: string,
    mimeType: string,
    audioInfo?: common_v1_common_pb.AudioInfo.AsObject,
  }
}

export class ResponseFormat extends jspb.Message {
  hasJsonObject(): boolean;
  clearJsonObject(): void;
  getJsonObject(): boolean;
  setJsonObject(value: boolean): void;

  hasJsonSchema(): boolean;
  clearJsonSchema(): void;
  getJsonSchema(): google_protobuf_struct_pb.Struct | undefined;
  setJsonSchema(value?: google_protobuf_struct_pb.Struct): void;

  getFormatCase(): ResponseFormat.FormatCase;
  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): ResponseFormat.AsObject;
  static toObject(includeInstance: boolean, msg: ResponseFormat): ResponseFormat.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: ResponseFormat, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): ResponseFormat;
  static deserializeBinaryFromReader(message: ResponseFormat, reader: jspb.BinaryReader): ResponseFormat;
}

export namespace ResponseFormat {
  export type AsObject = {
    jsonObject: boolean,
    jsonSchema?: google_protobuf_struct_pb.Struct.AsObject,
  }

  export enum FormatCase {
    FORMAT_NOT_SET = 0,
    JSON_OBJECT = 1,
    JSON_SCHEMA = 2,
  }
}

export class Usage extends jspb.Message {
  getPromptTokens(): number;
  setPromptTokens(value: number): void;

  getCompletionTokens(): number;
  setCompletionTokens(value: number): void;

  getTotalTokens(): number;
  setTotalTokens(value: number): void;

  getCachedPromptTokens(): number;
  setCachedPromptTokens(value: number): void;

  getReasoningTokens(): number;
  setReasoningTokens(value: number): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): Usage.AsObject;
  static toObject(includeInstance: boolean, msg: Usage): Usage.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: Usage, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): Usage;
  static deserializeBinaryFromReader(message: Usage, reader: jspb.BinaryReader): Usage;
}

export namespace Usage {
  export type AsObject = {
    promptTokens: number,
    completionTokens: number,
    totalTokens: number,
    cachedPromptTokens: number,
    reasoningTokens: number,
  }
}

export class ChatRequest extends jspb.Message {
  getName(): string;
  setName(value: string): void;

  getModel(): string;
  setModel(value: string): void;

  clearMessagesList(): void;
  getMessagesList(): Array<Message>;
  setMessagesList(value: Array<Message>): void;
  addMessages(value?: Message, index?: number): Message;

  clearToolsList(): void;
  getToolsList(): Array<Tool>;
  setToolsList(value: Array<Tool>): void;
  addTools(value?: Tool, index?: number): Tool;

  hasToolChoice(): boolean;
  clearToolChoice(): void;
  getToolChoice(): ToolChoice | undefined;
  setToolChoice(value?: ToolChoice): void;

  hasSampling(): boolean;
  clearSampling(): void;
  getSampling(): SamplingParams | undefined;
  setSampling(value?: SamplingParams): void;

  hasResponseFormat(): boolean;
  clearResponseFormat(): void;
  getResponseFormat(): ResponseFormat | undefined;
  setResponseFormat(value?: ResponseFormat): void;

  hasReasoning(): boolean;
  clearReasoning(): void;
  getReasoning(): ReasoningParams | undefined;
  setReasoning(value?: ReasoningParams): void;

  hasAudioOutput(): boolean;
  clearAudioOutput(): void;
  getAudioOutput(): AudioOutputParams | undefined;
  setAudioOutput(value?: AudioOutputParams): void;

  hasExtra(): boolean;
  clearExtra(): void;
  getExtra(): google_protobuf_struct_pb.Struct | undefined;
  setExtra(value?: google_protobuf_struct_pb.Struct): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): ChatRequest.AsObject;
  static toObject(includeInstance: boolean, msg: ChatRequest): ChatRequest.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: ChatRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): ChatRequest;
  static deserializeBinaryFromReader(message: ChatRequest, reader: jspb.BinaryReader): ChatRequest;
}

export namespace ChatRequest {
  export type AsObject = {
    name: string,
    model: string,
    messagesList: Array<Message.AsObject>,
    toolsList: Array<Tool.AsObject>,
    toolChoice?: ToolChoice.AsObject,
    sampling?: SamplingParams.AsObject,
    responseFormat?: ResponseFormat.AsObject,
    reasoning?: ReasoningParams.AsObject,
    audioOutput?: AudioOutputParams.AsObject,
    extra?: google_protobuf_struct_pb.Struct.AsObject,
  }
}

export class ToolCallDelta extends jspb.Message {
  getIndex(): number;
  setIndex(value: number): void;

  getId(): string;
  setId(value: string): void;

  getName(): string;
  setName(value: string): void;

  getArgumentsDelta(): string;
  setArgumentsDelta(value: string): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): ToolCallDelta.AsObject;
  static toObject(includeInstance: boolean, msg: ToolCallDelta): ToolCallDelta.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: ToolCallDelta, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): ToolCallDelta;
  static deserializeBinaryFromReader(message: ToolCallDelta, reader: jspb.BinaryReader): ToolCallDelta;
}

export namespace ToolCallDelta {
  export type AsObject = {
    index: number,
    id: string,
    name: string,
    argumentsDelta: string,
  }
}

export class ChatResponse extends jspb.Message {
  getModel(): string;
  setModel(value: string): void;

  getContentDelta(): string;
  setContentDelta(value: string): void;

  getReasoningDelta(): string;
  setReasoningDelta(value: string): void;

  clearToolCallDeltasList(): void;
  getToolCallDeltasList(): Array<ToolCallDelta>;
  setToolCallDeltasList(value: Array<ToolCallDelta>): void;
  addToolCallDeltas(value?: ToolCallDelta, index?: number): ToolCallDelta;

  getFinishReason(): FinishReasonMap[keyof FinishReasonMap];
  setFinishReason(value: FinishReasonMap[keyof FinishReasonMap]): void;

  hasUsage(): boolean;
  clearUsage(): void;
  getUsage(): Usage | undefined;
  setUsage(value?: Usage): void;

  hasAudioDelta(): boolean;
  clearAudioDelta(): void;
  getAudioDelta(): AudioDelta | undefined;
  setAudioDelta(value?: AudioDelta): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): ChatResponse.AsObject;
  static toObject(includeInstance: boolean, msg: ChatResponse): ChatResponse.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: ChatResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): ChatResponse;
  static deserializeBinaryFromReader(message: ChatResponse, reader: jspb.BinaryReader): ChatResponse;
}

export namespace ChatResponse {
  export type AsObject = {
    model: string,
    contentDelta: string,
    reasoningDelta: string,
    toolCallDeltasList: Array<ToolCallDelta.AsObject>,
    finishReason: FinishReasonMap[keyof FinishReasonMap],
    usage?: Usage.AsObject,
    audioDelta?: AudioDelta.AsObject,
  }
}

export class AudioDelta extends jspb.Message {
  getData(): Uint8Array | string;
  getData_asU8(): Uint8Array;
  getData_asB64(): string;
  setData(value: Uint8Array | string): void;

  getMimeType(): string;
  setMimeType(value: string): void;

  getTranscriptDelta(): string;
  setTranscriptDelta(value: string): void;

  hasAudioInfo(): boolean;
  clearAudioInfo(): void;
  getAudioInfo(): common_v1_common_pb.AudioInfo | undefined;
  setAudioInfo(value?: common_v1_common_pb.AudioInfo): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): AudioDelta.AsObject;
  static toObject(includeInstance: boolean, msg: AudioDelta): AudioDelta.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: AudioDelta, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): AudioDelta;
  static deserializeBinaryFromReader(message: AudioDelta, reader: jspb.BinaryReader): AudioDelta;
}

export namespace AudioDelta {
  export type AsObject = {
    data: Uint8Array | string,
    mimeType: string,
    transcriptDelta: string,
    audioInfo?: common_v1_common_pb.AudioInfo.AsObject,
  }
}

export class ModelInfo extends jspb.Message {
  getId(): string;
  setId(value: string): void;

  getBaseModel(): string;
  setBaseModel(value: string): void;

  getContextLength(): number;
  setContextLength(value: number): void;

  getSupportsTools(): boolean;
  setSupportsTools(value: boolean): void;

  getSupportsImages(): boolean;
  setSupportsImages(value: boolean): void;

  getSupportsEmbeddings(): boolean;
  setSupportsEmbeddings(value: boolean): void;

  getSupportsReasoning(): boolean;
  setSupportsReasoning(value: boolean): void;

  getIsDefault(): boolean;
  setIsDefault(value: boolean): void;

  getMaxOutputTokens(): number;
  setMaxOutputTokens(value: number): void;

  getSupportsAudioInput(): boolean;
  setSupportsAudioInput(value: boolean): void;

  getSupportsAudioOutput(): boolean;
  setSupportsAudioOutput(value: boolean): void;

  getSupportsAudioStreaming(): boolean;
  setSupportsAudioStreaming(value: boolean): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): ModelInfo.AsObject;
  static toObject(includeInstance: boolean, msg: ModelInfo): ModelInfo.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: ModelInfo, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): ModelInfo;
  static deserializeBinaryFromReader(message: ModelInfo, reader: jspb.BinaryReader): ModelInfo;
}

export namespace ModelInfo {
  export type AsObject = {
    id: string,
    baseModel: string,
    contextLength: number,
    supportsTools: boolean,
    supportsImages: boolean,
    supportsEmbeddings: boolean,
    supportsReasoning: boolean,
    isDefault: boolean,
    maxOutputTokens: number,
    supportsAudioInput: boolean,
    supportsAudioOutput: boolean,
    supportsAudioStreaming: boolean,
  }
}

export class ListModelsRequest extends jspb.Message {
  getName(): string;
  setName(value: string): void;

  hasExtra(): boolean;
  clearExtra(): void;
  getExtra(): google_protobuf_struct_pb.Struct | undefined;
  setExtra(value?: google_protobuf_struct_pb.Struct): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): ListModelsRequest.AsObject;
  static toObject(includeInstance: boolean, msg: ListModelsRequest): ListModelsRequest.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: ListModelsRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): ListModelsRequest;
  static deserializeBinaryFromReader(message: ListModelsRequest, reader: jspb.BinaryReader): ListModelsRequest;
}

export namespace ListModelsRequest {
  export type AsObject = {
    name: string,
    extra?: google_protobuf_struct_pb.Struct.AsObject,
  }
}

export class ListModelsResponse extends jspb.Message {
  clearModelsList(): void;
  getModelsList(): Array<ModelInfo>;
  setModelsList(value: Array<ModelInfo>): void;
  addModels(value?: ModelInfo, index?: number): ModelInfo;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): ListModelsResponse.AsObject;
  static toObject(includeInstance: boolean, msg: ListModelsResponse): ListModelsResponse.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: ListModelsResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): ListModelsResponse;
  static deserializeBinaryFromReader(message: ListModelsResponse, reader: jspb.BinaryReader): ListModelsResponse;
}

export namespace ListModelsResponse {
  export type AsObject = {
    modelsList: Array<ModelInfo.AsObject>,
  }
}

export class CountTokensRequest extends jspb.Message {
  getName(): string;
  setName(value: string): void;

  getModel(): string;
  setModel(value: string): void;

  clearMessagesList(): void;
  getMessagesList(): Array<Message>;
  setMessagesList(value: Array<Message>): void;
  addMessages(value?: Message, index?: number): Message;

  clearToolsList(): void;
  getToolsList(): Array<Tool>;
  setToolsList(value: Array<Tool>): void;
  addTools(value?: Tool, index?: number): Tool;

  hasExtra(): boolean;
  clearExtra(): void;
  getExtra(): google_protobuf_struct_pb.Struct | undefined;
  setExtra(value?: google_protobuf_struct_pb.Struct): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): CountTokensRequest.AsObject;
  static toObject(includeInstance: boolean, msg: CountTokensRequest): CountTokensRequest.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: CountTokensRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): CountTokensRequest;
  static deserializeBinaryFromReader(message: CountTokensRequest, reader: jspb.BinaryReader): CountTokensRequest;
}

export namespace CountTokensRequest {
  export type AsObject = {
    name: string,
    model: string,
    messagesList: Array<Message.AsObject>,
    toolsList: Array<Tool.AsObject>,
    extra?: google_protobuf_struct_pb.Struct.AsObject,
  }
}

export class CountTokensResponse extends jspb.Message {
  getTokenCount(): number;
  setTokenCount(value: number): void;

  getContextLength(): number;
  setContextLength(value: number): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): CountTokensResponse.AsObject;
  static toObject(includeInstance: boolean, msg: CountTokensResponse): CountTokensResponse.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: CountTokensResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): CountTokensResponse;
  static deserializeBinaryFromReader(message: CountTokensResponse, reader: jspb.BinaryReader): CountTokensResponse;
}

export namespace CountTokensResponse {
  export type AsObject = {
    tokenCount: number,
    contextLength: number,
  }
}

export class EmbedRequest extends jspb.Message {
  getName(): string;
  setName(value: string): void;

  getModel(): string;
  setModel(value: string): void;

  clearInputsList(): void;
  getInputsList(): Array<string>;
  setInputsList(value: Array<string>): void;
  addInputs(value: string, index?: number): string;

  hasDimensions(): boolean;
  clearDimensions(): void;
  getDimensions(): number;
  setDimensions(value: number): void;

  hasExtra(): boolean;
  clearExtra(): void;
  getExtra(): google_protobuf_struct_pb.Struct | undefined;
  setExtra(value?: google_protobuf_struct_pb.Struct): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): EmbedRequest.AsObject;
  static toObject(includeInstance: boolean, msg: EmbedRequest): EmbedRequest.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: EmbedRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): EmbedRequest;
  static deserializeBinaryFromReader(message: EmbedRequest, reader: jspb.BinaryReader): EmbedRequest;
}

export namespace EmbedRequest {
  export type AsObject = {
    name: string,
    model: string,
    inputsList: Array<string>,
    dimensions: number,
    extra?: google_protobuf_struct_pb.Struct.AsObject,
  }
}

export class Embedding extends jspb.Message {
  clearValuesList(): void;
  getValuesList(): Array<number>;
  setValuesList(value: Array<number>): void;
  addValues(value: number, index?: number): number;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): Embedding.AsObject;
  static toObject(includeInstance: boolean, msg: Embedding): Embedding.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: Embedding, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): Embedding;
  static deserializeBinaryFromReader(message: Embedding, reader: jspb.BinaryReader): Embedding;
}

export namespace Embedding {
  export type AsObject = {
    valuesList: Array<number>,
  }
}

export class EmbedResponse extends jspb.Message {
  clearEmbeddingsList(): void;
  getEmbeddingsList(): Array<Embedding>;
  setEmbeddingsList(value: Array<Embedding>): void;
  addEmbeddings(value?: Embedding, index?: number): Embedding;

  hasUsage(): boolean;
  clearUsage(): void;
  getUsage(): Usage | undefined;
  setUsage(value?: Usage): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): EmbedResponse.AsObject;
  static toObject(includeInstance: boolean, msg: EmbedResponse): EmbedResponse.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: EmbedResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): EmbedResponse;
  static deserializeBinaryFromReader(message: EmbedResponse, reader: jspb.BinaryReader): EmbedResponse;
}

export namespace EmbedResponse {
  export type AsObject = {
    embeddingsList: Array<Embedding.AsObject>,
    usage?: Usage.AsObject,
  }
}

export class LoadAdapterRequest extends jspb.Message {
  getName(): string;
  setName(value: string): void;

  getAdapterName(): string;
  setAdapterName(value: string): void;

  getPath(): string;
  setPath(value: string): void;

  getBaseModel(): string;
  setBaseModel(value: string): void;

  hasExtra(): boolean;
  clearExtra(): void;
  getExtra(): google_protobuf_struct_pb.Struct | undefined;
  setExtra(value?: google_protobuf_struct_pb.Struct): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): LoadAdapterRequest.AsObject;
  static toObject(includeInstance: boolean, msg: LoadAdapterRequest): LoadAdapterRequest.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: LoadAdapterRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): LoadAdapterRequest;
  static deserializeBinaryFromReader(message: LoadAdapterRequest, reader: jspb.BinaryReader): LoadAdapterRequest;
}

export namespace LoadAdapterRequest {
  export type AsObject = {
    name: string,
    adapterName: string,
    path: string,
    baseModel: string,
    extra?: google_protobuf_struct_pb.Struct.AsObject,
  }
}

export class LoadAdapterResponse extends jspb.Message {
  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): LoadAdapterResponse.AsObject;
  static toObject(includeInstance: boolean, msg: LoadAdapterResponse): LoadAdapterResponse.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: LoadAdapterResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): LoadAdapterResponse;
  static deserializeBinaryFromReader(message: LoadAdapterResponse, reader: jspb.BinaryReader): LoadAdapterResponse;
}

export namespace LoadAdapterResponse {
  export type AsObject = {
  }
}

export class UnloadAdapterRequest extends jspb.Message {
  getName(): string;
  setName(value: string): void;

  getAdapterName(): string;
  setAdapterName(value: string): void;

  hasExtra(): boolean;
  clearExtra(): void;
  getExtra(): google_protobuf_struct_pb.Struct | undefined;
  setExtra(value?: google_protobuf_struct_pb.Struct): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): UnloadAdapterRequest.AsObject;
  static toObject(includeInstance: boolean, msg: UnloadAdapterRequest): UnloadAdapterRequest.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: UnloadAdapterRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): UnloadAdapterRequest;
  static deserializeBinaryFromReader(message: UnloadAdapterRequest, reader: jspb.BinaryReader): UnloadAdapterRequest;
}

export namespace UnloadAdapterRequest {
  export type AsObject = {
    name: string,
    adapterName: string,
    extra?: google_protobuf_struct_pb.Struct.AsObject,
  }
}

export class UnloadAdapterResponse extends jspb.Message {
  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): UnloadAdapterResponse.AsObject;
  static toObject(includeInstance: boolean, msg: UnloadAdapterResponse): UnloadAdapterResponse.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: UnloadAdapterResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): UnloadAdapterResponse;
  static deserializeBinaryFromReader(message: UnloadAdapterResponse, reader: jspb.BinaryReader): UnloadAdapterResponse;
}

export namespace UnloadAdapterResponse {
  export type AsObject = {
  }
}

export interface RoleMap {
  ROLE_UNSPECIFIED: 0;
  ROLE_SYSTEM: 1;
  ROLE_USER: 2;
  ROLE_ASSISTANT: 3;
  ROLE_TOOL: 4;
}

export const Role: RoleMap;

export interface FinishReasonMap {
  FINISH_REASON_UNSPECIFIED: 0;
  FINISH_REASON_STOP: 1;
  FINISH_REASON_LENGTH: 2;
  FINISH_REASON_TOOL_CALLS: 3;
  FINISH_REASON_CONTENT_FILTER: 4;
}

export const FinishReason: FinishReasonMap;

export interface ToolChoiceModeMap {
  TOOL_CHOICE_MODE_UNSPECIFIED: 0;
  TOOL_CHOICE_MODE_NONE: 1;
  TOOL_CHOICE_MODE_REQUIRED: 2;
}

export const ToolChoiceMode: ToolChoiceModeMap;

export interface ReasoningEffortMap {
  REASONING_EFFORT_UNSPECIFIED: 0;
  REASONING_EFFORT_MINIMAL: 1;
  REASONING_EFFORT_LOW: 2;
  REASONING_EFFORT_MEDIUM: 3;
  REASONING_EFFORT_HIGH: 4;
}

export const ReasoningEffort: ReasoningEffortMap;

