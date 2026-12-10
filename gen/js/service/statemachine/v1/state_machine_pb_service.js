// package: viam.service.statemachine.v1
// file: service/statemachine/v1/state_machine.proto

var service_statemachine_v1_state_machine_pb = require("../../../service/statemachine/v1/state_machine_pb");
var common_v1_common_pb = require("../../../common/v1/common_pb");
var grpc = require("@improbable-eng/grpc-web").grpc;

var StateMachineService = (function () {
  function StateMachineService() {}
  StateMachineService.serviceName = "viam.service.statemachine.v1.StateMachineService";
  return StateMachineService;
}());

StateMachineService.GetState = {
  methodName: "GetState",
  service: StateMachineService,
  requestStream: false,
  responseStream: false,
  requestType: service_statemachine_v1_state_machine_pb.GetStateRequest,
  responseType: service_statemachine_v1_state_machine_pb.GetStateResponse
};

StateMachineService.SendEvent = {
  methodName: "SendEvent",
  service: StateMachineService,
  requestStream: false,
  responseStream: false,
  requestType: service_statemachine_v1_state_machine_pb.SendEventRequest,
  responseType: service_statemachine_v1_state_machine_pb.SendEventResponse
};

StateMachineService.GetHistory = {
  methodName: "GetHistory",
  service: StateMachineService,
  requestStream: false,
  responseStream: false,
  requestType: service_statemachine_v1_state_machine_pb.GetHistoryRequest,
  responseType: service_statemachine_v1_state_machine_pb.GetHistoryResponse
};

StateMachineService.GetDefinition = {
  methodName: "GetDefinition",
  service: StateMachineService,
  requestStream: false,
  responseStream: false,
  requestType: service_statemachine_v1_state_machine_pb.GetDefinitionRequest,
  responseType: service_statemachine_v1_state_machine_pb.GetDefinitionResponse
};

StateMachineService.Stop = {
  methodName: "Stop",
  service: StateMachineService,
  requestStream: false,
  responseStream: false,
  requestType: service_statemachine_v1_state_machine_pb.StopRequest,
  responseType: service_statemachine_v1_state_machine_pb.StopResponse
};

StateMachineService.Reset = {
  methodName: "Reset",
  service: StateMachineService,
  requestStream: false,
  responseStream: false,
  requestType: service_statemachine_v1_state_machine_pb.ResetRequest,
  responseType: service_statemachine_v1_state_machine_pb.ResetResponse
};

StateMachineService.DoCommand = {
  methodName: "DoCommand",
  service: StateMachineService,
  requestStream: false,
  responseStream: false,
  requestType: common_v1_common_pb.DoCommandRequest,
  responseType: common_v1_common_pb.DoCommandResponse
};

StateMachineService.GetStatus = {
  methodName: "GetStatus",
  service: StateMachineService,
  requestStream: false,
  responseStream: false,
  requestType: common_v1_common_pb.GetStatusRequest,
  responseType: common_v1_common_pb.GetStatusResponse
};

exports.StateMachineService = StateMachineService;

function StateMachineServiceClient(serviceHost, options) {
  this.serviceHost = serviceHost;
  this.options = options || {};
}

StateMachineServiceClient.prototype.getState = function getState(requestMessage, metadata, callback) {
  if (arguments.length === 2) {
    callback = arguments[1];
  }
  var client = grpc.unary(StateMachineService.GetState, {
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

StateMachineServiceClient.prototype.sendEvent = function sendEvent(requestMessage, metadata, callback) {
  if (arguments.length === 2) {
    callback = arguments[1];
  }
  var client = grpc.unary(StateMachineService.SendEvent, {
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

StateMachineServiceClient.prototype.getHistory = function getHistory(requestMessage, metadata, callback) {
  if (arguments.length === 2) {
    callback = arguments[1];
  }
  var client = grpc.unary(StateMachineService.GetHistory, {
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

StateMachineServiceClient.prototype.getDefinition = function getDefinition(requestMessage, metadata, callback) {
  if (arguments.length === 2) {
    callback = arguments[1];
  }
  var client = grpc.unary(StateMachineService.GetDefinition, {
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

StateMachineServiceClient.prototype.stop = function stop(requestMessage, metadata, callback) {
  if (arguments.length === 2) {
    callback = arguments[1];
  }
  var client = grpc.unary(StateMachineService.Stop, {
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

StateMachineServiceClient.prototype.reset = function reset(requestMessage, metadata, callback) {
  if (arguments.length === 2) {
    callback = arguments[1];
  }
  var client = grpc.unary(StateMachineService.Reset, {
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

StateMachineServiceClient.prototype.doCommand = function doCommand(requestMessage, metadata, callback) {
  if (arguments.length === 2) {
    callback = arguments[1];
  }
  var client = grpc.unary(StateMachineService.DoCommand, {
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

StateMachineServiceClient.prototype.getStatus = function getStatus(requestMessage, metadata, callback) {
  if (arguments.length === 2) {
    callback = arguments[1];
  }
  var client = grpc.unary(StateMachineService.GetStatus, {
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

exports.StateMachineServiceClient = StateMachineServiceClient;

