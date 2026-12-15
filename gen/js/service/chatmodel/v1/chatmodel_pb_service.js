// package: viam.service.chatmodel.v1
// file: service/chatmodel/v1/chatmodel.proto

var service_chatmodel_v1_chatmodel_pb = require("../../../service/chatmodel/v1/chatmodel_pb");
var common_v1_common_pb = require("../../../common/v1/common_pb");
var grpc = require("@improbable-eng/grpc-web").grpc;

var ChatModelService = (function () {
  function ChatModelService() {}
  ChatModelService.serviceName = "viam.service.chatmodel.v1.ChatModelService";
  return ChatModelService;
}());

ChatModelService.Chat = {
  methodName: "Chat",
  service: ChatModelService,
  requestStream: false,
  responseStream: true,
  requestType: service_chatmodel_v1_chatmodel_pb.ChatRequest,
  responseType: service_chatmodel_v1_chatmodel_pb.ChatResponse
};

ChatModelService.ListModels = {
  methodName: "ListModels",
  service: ChatModelService,
  requestStream: false,
  responseStream: false,
  requestType: service_chatmodel_v1_chatmodel_pb.ListModelsRequest,
  responseType: service_chatmodel_v1_chatmodel_pb.ListModelsResponse
};

ChatModelService.CountTokens = {
  methodName: "CountTokens",
  service: ChatModelService,
  requestStream: false,
  responseStream: false,
  requestType: service_chatmodel_v1_chatmodel_pb.CountTokensRequest,
  responseType: service_chatmodel_v1_chatmodel_pb.CountTokensResponse
};

ChatModelService.Embed = {
  methodName: "Embed",
  service: ChatModelService,
  requestStream: false,
  responseStream: false,
  requestType: service_chatmodel_v1_chatmodel_pb.EmbedRequest,
  responseType: service_chatmodel_v1_chatmodel_pb.EmbedResponse
};

ChatModelService.LoadAdapter = {
  methodName: "LoadAdapter",
  service: ChatModelService,
  requestStream: false,
  responseStream: false,
  requestType: service_chatmodel_v1_chatmodel_pb.LoadAdapterRequest,
  responseType: service_chatmodel_v1_chatmodel_pb.LoadAdapterResponse
};

ChatModelService.UnloadAdapter = {
  methodName: "UnloadAdapter",
  service: ChatModelService,
  requestStream: false,
  responseStream: false,
  requestType: service_chatmodel_v1_chatmodel_pb.UnloadAdapterRequest,
  responseType: service_chatmodel_v1_chatmodel_pb.UnloadAdapterResponse
};

ChatModelService.DoCommand = {
  methodName: "DoCommand",
  service: ChatModelService,
  requestStream: false,
  responseStream: false,
  requestType: common_v1_common_pb.DoCommandRequest,
  responseType: common_v1_common_pb.DoCommandResponse
};

ChatModelService.GetStatus = {
  methodName: "GetStatus",
  service: ChatModelService,
  requestStream: false,
  responseStream: false,
  requestType: common_v1_common_pb.GetStatusRequest,
  responseType: common_v1_common_pb.GetStatusResponse
};

exports.ChatModelService = ChatModelService;

function ChatModelServiceClient(serviceHost, options) {
  this.serviceHost = serviceHost;
  this.options = options || {};
}

ChatModelServiceClient.prototype.chat = function chat(requestMessage, metadata) {
  var listeners = {
    data: [],
    end: [],
    status: []
  };
  var client = grpc.invoke(ChatModelService.Chat, {
    request: requestMessage,
    host: this.serviceHost,
    metadata: metadata,
    transport: this.options.transport,
    debug: this.options.debug,
    onMessage: function (responseMessage) {
      listeners.data.forEach(function (handler) {
        handler(responseMessage);
      });
    },
    onEnd: function (status, statusMessage, trailers) {
      listeners.status.forEach(function (handler) {
        handler({ code: status, details: statusMessage, metadata: trailers });
      });
      listeners.end.forEach(function (handler) {
        handler({ code: status, details: statusMessage, metadata: trailers });
      });
      listeners = null;
    }
  });
  return {
    on: function (type, handler) {
      listeners[type].push(handler);
      return this;
    },
    cancel: function () {
      listeners = null;
      client.close();
    }
  };
};

ChatModelServiceClient.prototype.listModels = function listModels(requestMessage, metadata, callback) {
  if (arguments.length === 2) {
    callback = arguments[1];
  }
  var client = grpc.unary(ChatModelService.ListModels, {
    request: requestMessage,
    host: this.serviceHost,
    metadata: metadata,
    transport: this.options.transport,
    debug: this.options.debug,
    onEnd: function (response) {
      if (callback) {
        if (response.status !== grpc.Code.OK) {
          var err = new Error(response.statusMessage);
          err.code = response.status;
          err.metadata = response.trailers;
          callback(err, null);
        } else {
          callback(null, response.message);
        }
      }
    }
  });
  return {
    cancel: function () {
      callback = null;
      client.close();
    }
  };
};

ChatModelServiceClient.prototype.countTokens = function countTokens(requestMessage, metadata, callback) {
  if (arguments.length === 2) {
    callback = arguments[1];
  }
  var client = grpc.unary(ChatModelService.CountTokens, {
    request: requestMessage,
    host: this.serviceHost,
    metadata: metadata,
    transport: this.options.transport,
    debug: this.options.debug,
    onEnd: function (response) {
      if (callback) {
        if (response.status !== grpc.Code.OK) {
          var err = new Error(response.statusMessage);
          err.code = response.status;
          err.metadata = response.trailers;
          callback(err, null);
        } else {
          callback(null, response.message);
        }
      }
    }
  });
  return {
    cancel: function () {
      callback = null;
      client.close();
    }
  };
};

ChatModelServiceClient.prototype.embed = function embed(requestMessage, metadata, callback) {
  if (arguments.length === 2) {
    callback = arguments[1];
  }
  var client = grpc.unary(ChatModelService.Embed, {
    request: requestMessage,
    host: this.serviceHost,
    metadata: metadata,
    transport: this.options.transport,
    debug: this.options.debug,
    onEnd: function (response) {
      if (callback) {
        if (response.status !== grpc.Code.OK) {
          var err = new Error(response.statusMessage);
          err.code = response.status;
          err.metadata = response.trailers;
          callback(err, null);
        } else {
          callback(null, response.message);
        }
      }
    }
  });
  return {
    cancel: function () {
      callback = null;
      client.close();
    }
  };
};

ChatModelServiceClient.prototype.loadAdapter = function loadAdapter(requestMessage, metadata, callback) {
  if (arguments.length === 2) {
    callback = arguments[1];
  }
  var client = grpc.unary(ChatModelService.LoadAdapter, {
    request: requestMessage,
    host: this.serviceHost,
    metadata: metadata,
    transport: this.options.transport,
    debug: this.options.debug,
    onEnd: function (response) {
      if (callback) {
        if (response.status !== grpc.Code.OK) {
          var err = new Error(response.statusMessage);
          err.code = response.status;
          err.metadata = response.trailers;
          callback(err, null);
        } else {
          callback(null, response.message);
        }
      }
    }
  });
  return {
    cancel: function () {
      callback = null;
      client.close();
    }
  };
};

ChatModelServiceClient.prototype.unloadAdapter = function unloadAdapter(requestMessage, metadata, callback) {
  if (arguments.length === 2) {
    callback = arguments[1];
  }
  var client = grpc.unary(ChatModelService.UnloadAdapter, {
    request: requestMessage,
    host: this.serviceHost,
    metadata: metadata,
    transport: this.options.transport,
    debug: this.options.debug,
    onEnd: function (response) {
      if (callback) {
        if (response.status !== grpc.Code.OK) {
          var err = new Error(response.statusMessage);
          err.code = response.status;
          err.metadata = response.trailers;
          callback(err, null);
        } else {
          callback(null, response.message);
        }
      }
    }
  });
  return {
    cancel: function () {
      callback = null;
      client.close();
    }
  };
};

ChatModelServiceClient.prototype.doCommand = function doCommand(requestMessage, metadata, callback) {
  if (arguments.length === 2) {
    callback = arguments[1];
  }
  var client = grpc.unary(ChatModelService.DoCommand, {
    request: requestMessage,
    host: this.serviceHost,
    metadata: metadata,
    transport: this.options.transport,
    debug: this.options.debug,
    onEnd: function (response) {
      if (callback) {
        if (response.status !== grpc.Code.OK) {
          var err = new Error(response.statusMessage);
          err.code = response.status;
          err.metadata = response.trailers;
          callback(err, null);
        } else {
          callback(null, response.message);
        }
      }
    }
  });
  return {
    cancel: function () {
      callback = null;
      client.close();
    }
  };
};

ChatModelServiceClient.prototype.getStatus = function getStatus(requestMessage, metadata, callback) {
  if (arguments.length === 2) {
    callback = arguments[1];
  }
  var client = grpc.unary(ChatModelService.GetStatus, {
    request: requestMessage,
    host: this.serviceHost,
    metadata: metadata,
    transport: this.options.transport,
    debug: this.options.debug,
    onEnd: function (response) {
      if (callback) {
        if (response.status !== grpc.Code.OK) {
          var err = new Error(response.statusMessage);
          err.code = response.status;
          err.metadata = response.trailers;
          callback(err, null);
        } else {
          callback(null, response.message);
        }
      }
    }
  });
  return {
    cancel: function () {
      callback = null;
      client.close();
    }
  };
};

exports.ChatModelServiceClient = ChatModelServiceClient;

