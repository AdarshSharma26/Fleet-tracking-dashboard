import {BASE_URL} from "./config/config.js";

let ws = null;
let connected = false;
let listeners = {};

ws = new WebSocket(BASE_URL);

const emit = (event, data) => {
    if(listeners[event]){
        listeners[event].forEach(fn => {
            fn(data);
        });
    }
}

export const on = (event, fn) => {
    if(!listeners[event]){
        listeners[event] = [];
    }
    listeners[event].push(fn);
}

export const off = (event, fn) => {
    if(listeners[event]){
        listeners[event] = listeners[event].filter(listener => listener !== fn);
        if(listeners[event].length === 0){
            delete listeners[event];
        }
    }
}

ws.onopen = () => {
  connected = true;
  emit("connected", connected);
};

ws.onmessage = (event) => {
    const custom = JSON.parse(event.data);
    const { type, data, timestamp } = custom;
    emit(type, data, timestamp);
}


export {ws as socket};
