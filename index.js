import { NativeModules } from "react-native";

const { CreateThumbnail } = NativeModules;

export const createThumbnail = CreateThumbnail?.create
  ? (config) => CreateThumbnail.create(config)
  : () => Promise.reject(new Error("CreateThumbnail native module is not available"));

export default CreateThumbnail ?? { create: createThumbnail };
