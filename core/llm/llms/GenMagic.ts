import OpenAI from "./OpenAI.js";

import type { LLMOptions } from "../../index.js";

class GenMagic extends OpenAI {
  static providerName = "genmagic";
  static defaultOptions: Partial<LLMOptions> = {
    apiBase: "https://genmagic.co/api/v1/",
    model: "google/gemma-4-31b-it:free",
    useLegacyCompletionsEndpoint: false,
  };
}

export default GenMagic;
