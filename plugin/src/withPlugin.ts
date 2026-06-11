import type { ConfigPlugin } from "expo/config-plugins";

import type { PluginProps } from "./options";
import withAndroidPlugin from "./withAndroidPlugin";
import withIosPlugin from "./withIosPlugin";

const withPlugin: ConfigPlugin<PluginProps> = (config, options) => {
  // Apply Android modifications first
  config = withAndroidPlugin(config, options?.android || {});
  // Then apply iOS modifications and return
  return withIosPlugin(config, options?.ios || {});
};

export default withPlugin;
