/** wasm-facade's API for the plugins: the model, the generic patterns, the target interface, the regions and the runner */
export { type Config, configOf, rootOf, type TargetConfig } from './config.ts';
export { cached, extractorOf, platformDir, prebuilt } from './extractor.ts';
export {
  type Api,
  type Attributes,
  type Call,
  camel,
  checkedApi,
  type Declared,
  enumOf,
  type Field,
  HEADER_OF,
  joined,
  kebab,
  lowerFirst,
  NONE,
  type Param,
  pyDoc,
  pyLiteral,
  pyTypeOf,
  SCHEMA,
  type Signature,
  snake,
  structOf,
  text,
  tsDoc,
  tsTypeOf,
  upperFirst,
  variantNames,
  wrap,
} from './model.ts';
export { apply, region } from './output.ts';
export {
  type ApiRecord,
  type Class,
  classes,
  converters,
  type Event,
  events,
  eventsName,
  eventsOf,
  type Flat,
  flatOf,
  functions,
  type Host,
  type HostEvent,
  type HostEvents,
  type HostMethod,
  type HostParam,
  hosts,
  moduleApi,
  type OptionField,
  type Options,
  optionParams,
  options,
  type RecordField,
  records,
  type Setting,
  settingCalls,
  settings,
  type Union,
  unions,
} from './patterns.ts';
export { pluginPath } from './plugin.ts';
export { extract, type Report, type RunOptions, readApi, run, targetsOf } from './run.ts';
export { fresh, inputsOf, modulesOf, stamp } from './stamp.ts';
export { type Context, type Output, option, type Target } from './target.ts';
export { flatDecoderCode, type Loaded } from './targets/typescript.ts';
export { VERSION } from './version.ts';
