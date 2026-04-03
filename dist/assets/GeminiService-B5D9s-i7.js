var j;(function(e){e.STRING="string",e.NUMBER="number",e.INTEGER="integer",e.BOOLEAN="boolean",e.ARRAY="array",e.OBJECT="object"})(j||(j={}));/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var P;(function(e){e.LANGUAGE_UNSPECIFIED="language_unspecified",e.PYTHON="python"})(P||(P={}));var $;(function(e){e.OUTCOME_UNSPECIFIED="outcome_unspecified",e.OUTCOME_OK="outcome_ok",e.OUTCOME_FAILED="outcome_failed",e.OUTCOME_DEADLINE_EXCEEDED="outcome_deadline_exceeded"})($||($={}));/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const F=["user","model","function","system"];var U;(function(e){e.HARM_CATEGORY_UNSPECIFIED="HARM_CATEGORY_UNSPECIFIED",e.HARM_CATEGORY_HATE_SPEECH="HARM_CATEGORY_HATE_SPEECH",e.HARM_CATEGORY_SEXUALLY_EXPLICIT="HARM_CATEGORY_SEXUALLY_EXPLICIT",e.HARM_CATEGORY_HARASSMENT="HARM_CATEGORY_HARASSMENT",e.HARM_CATEGORY_DANGEROUS_CONTENT="HARM_CATEGORY_DANGEROUS_CONTENT",e.HARM_CATEGORY_CIVIC_INTEGRITY="HARM_CATEGORY_CIVIC_INTEGRITY"})(U||(U={}));var K;(function(e){e.HARM_BLOCK_THRESHOLD_UNSPECIFIED="HARM_BLOCK_THRESHOLD_UNSPECIFIED",e.BLOCK_LOW_AND_ABOVE="BLOCK_LOW_AND_ABOVE",e.BLOCK_MEDIUM_AND_ABOVE="BLOCK_MEDIUM_AND_ABOVE",e.BLOCK_ONLY_HIGH="BLOCK_ONLY_HIGH",e.BLOCK_NONE="BLOCK_NONE"})(K||(K={}));var Y;(function(e){e.HARM_PROBABILITY_UNSPECIFIED="HARM_PROBABILITY_UNSPECIFIED",e.NEGLIGIBLE="NEGLIGIBLE",e.LOW="LOW",e.MEDIUM="MEDIUM",e.HIGH="HIGH"})(Y||(Y={}));var B;(function(e){e.BLOCKED_REASON_UNSPECIFIED="BLOCKED_REASON_UNSPECIFIED",e.SAFETY="SAFETY",e.OTHER="OTHER"})(B||(B={}));var R;(function(e){e.FINISH_REASON_UNSPECIFIED="FINISH_REASON_UNSPECIFIED",e.STOP="STOP",e.MAX_TOKENS="MAX_TOKENS",e.SAFETY="SAFETY",e.RECITATION="RECITATION",e.LANGUAGE="LANGUAGE",e.BLOCKLIST="BLOCKLIST",e.PROHIBITED_CONTENT="PROHIBITED_CONTENT",e.SPII="SPII",e.MALFORMED_FUNCTION_CALL="MALFORMED_FUNCTION_CALL",e.OTHER="OTHER"})(R||(R={}));var J;(function(e){e.TASK_TYPE_UNSPECIFIED="TASK_TYPE_UNSPECIFIED",e.RETRIEVAL_QUERY="RETRIEVAL_QUERY",e.RETRIEVAL_DOCUMENT="RETRIEVAL_DOCUMENT",e.SEMANTIC_SIMILARITY="SEMANTIC_SIMILARITY",e.CLASSIFICATION="CLASSIFICATION",e.CLUSTERING="CLUSTERING"})(J||(J={}));var z;(function(e){e.MODE_UNSPECIFIED="MODE_UNSPECIFIED",e.AUTO="AUTO",e.ANY="ANY",e.NONE="NONE"})(z||(z={}));var V;(function(e){e.MODE_UNSPECIFIED="MODE_UNSPECIFIED",e.MODE_DYNAMIC="MODE_DYNAMIC"})(V||(V={}));/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class h extends Error{constructor(t){super(`[GoogleGenerativeAI Error]: ${t}`)}}class v extends h{constructor(t,n){super(t),this.response=n}}class ie extends h{constructor(t,n,i,s){super(t),this.status=n,this.statusText=i,this.errorDetails=s}}class _ extends h{}class se extends h{}/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ce="https://generativelanguage.googleapis.com",le="v1beta",de="0.24.1",ue="genai-js";var C;(function(e){e.GENERATE_CONTENT="generateContent",e.STREAM_GENERATE_CONTENT="streamGenerateContent",e.COUNT_TOKENS="countTokens",e.EMBED_CONTENT="embedContent",e.BATCH_EMBED_CONTENTS="batchEmbedContents"})(C||(C={}));class fe{constructor(t,n,i,s,o){this.model=t,this.task=n,this.apiKey=i,this.stream=s,this.requestOptions=o}toString(){var t,n;const i=((t=this.requestOptions)===null||t===void 0?void 0:t.apiVersion)||le;let o=`${((n=this.requestOptions)===null||n===void 0?void 0:n.baseUrl)||ce}/${i}/${this.model}:${this.task}`;return this.stream&&(o+="?alt=sse"),o}}function he(e){const t=[];return e!=null&&e.apiClient&&t.push(e.apiClient),t.push(`${ue}/${de}`),t.join(" ")}async function me(e){var t;const n=new Headers;n.append("Content-Type","application/json"),n.append("x-goog-api-client",he(e.requestOptions)),n.append("x-goog-api-key",e.apiKey);let i=(t=e.requestOptions)===null||t===void 0?void 0:t.customHeaders;if(i){if(!(i instanceof Headers))try{i=new Headers(i)}catch(s){throw new _(`unable to convert customHeaders value ${JSON.stringify(i)} to Headers: ${s.message}`)}for(const[s,o]of i.entries()){if(s==="x-goog-api-key")throw new _(`Cannot set reserved header name ${s}`);if(s==="x-goog-api-client")throw new _(`Header name ${s} can only be set using the apiClient field`);n.append(s,o)}}return n}async function pe(e,t,n,i,s,o){const r=new fe(e,t,n,i,o);return{url:r.toString(),fetchOptions:Object.assign(Object.assign({},_e(o)),{method:"POST",headers:await me(r),body:s})}}async function O(e,t,n,i,s,o={},r=fetch){const{url:a,fetchOptions:c}=await pe(e,t,n,i,s,o);return ge(a,c,r)}async function ge(e,t,n=fetch){let i;try{i=await n(e,t)}catch(s){Ee(s,e)}return i.ok||await ye(i,e),i}function Ee(e,t){let n=e;throw n.name==="AbortError"?(n=new se(`Request aborted when fetching ${t.toString()}: ${e.message}`),n.stack=e.stack):e instanceof ie||e instanceof _||(n=new h(`Error fetching from ${t.toString()}: ${e.message}`),n.stack=e.stack),n}async function ye(e,t){let n="",i;try{const s=await e.json();n=s.error.message,s.error.details&&(n+=` ${JSON.stringify(s.error.details)}`,i=s.error.details)}catch{}throw new ie(`Error fetching from ${t.toString()}: [${e.status} ${e.statusText}] ${n}`,e.status,e.statusText,i)}function _e(e){const t={};if((e==null?void 0:e.signal)!==void 0||(e==null?void 0:e.timeout)>=0){const n=new AbortController;(e==null?void 0:e.timeout)>=0&&setTimeout(()=>n.abort(),e.timeout),e!=null&&e.signal&&e.signal.addEventListener("abort",()=>{n.abort()}),t.signal=n.signal}return t}/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function S(e){return e.text=()=>{if(e.candidates&&e.candidates.length>0){if(e.candidates.length>1&&console.warn(`This response had ${e.candidates.length} candidates. Returning text from the first candidate only. Access response.candidates directly to use the other candidates.`),b(e.candidates[0]))throw new v(`${y(e)}`,e);return Ce(e)}else if(e.promptFeedback)throw new v(`Text not available. ${y(e)}`,e);return""},e.functionCall=()=>{if(e.candidates&&e.candidates.length>0){if(e.candidates.length>1&&console.warn(`This response had ${e.candidates.length} candidates. Returning function calls from the first candidate only. Access response.candidates directly to use the other candidates.`),b(e.candidates[0]))throw new v(`${y(e)}`,e);return console.warn("response.functionCall() is deprecated. Use response.functionCalls() instead."),W(e)[0]}else if(e.promptFeedback)throw new v(`Function call not available. ${y(e)}`,e)},e.functionCalls=()=>{if(e.candidates&&e.candidates.length>0){if(e.candidates.length>1&&console.warn(`This response had ${e.candidates.length} candidates. Returning function calls from the first candidate only. Access response.candidates directly to use the other candidates.`),b(e.candidates[0]))throw new v(`${y(e)}`,e);return W(e)}else if(e.promptFeedback)throw new v(`Function call not available. ${y(e)}`,e)},e}function Ce(e){var t,n,i,s;const o=[];if(!((n=(t=e.candidates)===null||t===void 0?void 0:t[0].content)===null||n===void 0)&&n.parts)for(const r of(s=(i=e.candidates)===null||i===void 0?void 0:i[0].content)===null||s===void 0?void 0:s.parts)r.text&&o.push(r.text),r.executableCode&&o.push("\n```"+r.executableCode.language+`
`+r.executableCode.code+"\n```\n"),r.codeExecutionResult&&o.push("\n```\n"+r.codeExecutionResult.output+"\n```\n");return o.length>0?o.join(""):""}function W(e){var t,n,i,s;const o=[];if(!((n=(t=e.candidates)===null||t===void 0?void 0:t[0].content)===null||n===void 0)&&n.parts)for(const r of(s=(i=e.candidates)===null||i===void 0?void 0:i[0].content)===null||s===void 0?void 0:s.parts)r.functionCall&&o.push(r.functionCall);if(o.length>0)return o}const ve=[R.RECITATION,R.SAFETY,R.LANGUAGE];function b(e){return!!e.finishReason&&ve.includes(e.finishReason)}function y(e){var t,n,i;let s="";if((!e.candidates||e.candidates.length===0)&&e.promptFeedback)s+="Response was blocked",!((t=e.promptFeedback)===null||t===void 0)&&t.blockReason&&(s+=` due to ${e.promptFeedback.blockReason}`),!((n=e.promptFeedback)===null||n===void 0)&&n.blockReasonMessage&&(s+=`: ${e.promptFeedback.blockReasonMessage}`);else if(!((i=e.candidates)===null||i===void 0)&&i[0]){const o=e.candidates[0];b(o)&&(s+=`Candidate was blocked due to ${o.finishReason}`,o.finishMessage&&(s+=`: ${o.finishMessage}`))}return s}function I(e){return this instanceof I?(this.v=e,this):new I(e)}function Re(e,t,n){if(!Symbol.asyncIterator)throw new TypeError("Symbol.asyncIterator is not defined.");var i=n.apply(e,t||[]),s,o=[];return s={},r("next"),r("throw"),r("return"),s[Symbol.asyncIterator]=function(){return this},s;function r(d){i[d]&&(s[d]=function(l){return new Promise(function(f,E){o.push([d,l,f,E])>1||a(d,l)})})}function a(d,l){try{c(i[d](l))}catch(f){g(o[0][3],f)}}function c(d){d.value instanceof I?Promise.resolve(d.value.v).then(m,p):g(o[0][2],d)}function m(d){a("next",d)}function p(d){a("throw",d)}function g(d,l){d(l),o.shift(),o.length&&a(o[0][0],o[0][1])}}/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const X=/^data\: (.*)(?:\n\n|\r\r|\r\n\r\n)/;function Ie(e){const t=e.body.pipeThrough(new TextDecoderStream("utf8",{fatal:!0})),n=we(t),[i,s]=n.tee();return{stream:Oe(i),response:Ae(s)}}async function Ae(e){const t=[],n=e.getReader();for(;;){const{done:i,value:s}=await n.read();if(i)return S(be(t));t.push(s)}}function Oe(e){return Re(this,arguments,function*(){const n=e.getReader();for(;;){const{value:i,done:s}=yield I(n.read());if(s)break;yield yield I(S(i))}})}function we(e){const t=e.getReader();return new ReadableStream({start(i){let s="";return o();function o(){return t.read().then(({value:r,done:a})=>{if(a){if(s.trim()){i.error(new h("Failed to parse stream"));return}i.close();return}s+=r;let c=s.match(X),m;for(;c;){try{m=JSON.parse(c[1])}catch{i.error(new h(`Error parsing JSON response: "${c[1]}"`));return}i.enqueue(m),s=s.substring(c[0].length),c=s.match(X)}return o()}).catch(r=>{let a=r;throw a.stack=r.stack,a.name==="AbortError"?a=new se("Request aborted when reading from the stream"):a=new h("Error reading from the stream"),a})}}})}function be(e){const t=e[e.length-1],n={promptFeedback:t==null?void 0:t.promptFeedback};for(const i of e){if(i.candidates){let s=0;for(const o of i.candidates)if(n.candidates||(n.candidates=[]),n.candidates[s]||(n.candidates[s]={index:s}),n.candidates[s].citationMetadata=o.citationMetadata,n.candidates[s].groundingMetadata=o.groundingMetadata,n.candidates[s].finishReason=o.finishReason,n.candidates[s].finishMessage=o.finishMessage,n.candidates[s].safetyRatings=o.safetyRatings,o.content&&o.content.parts){n.candidates[s].content||(n.candidates[s].content={role:o.content.role||"user",parts:[]});const r={};for(const a of o.content.parts)a.text&&(r.text=a.text),a.functionCall&&(r.functionCall=a.functionCall),a.executableCode&&(r.executableCode=a.executableCode),a.codeExecutionResult&&(r.codeExecutionResult=a.codeExecutionResult),Object.keys(r).length===0&&(r.text=""),n.candidates[s].content.parts.push(r)}s++}i.usageMetadata&&(n.usageMetadata=i.usageMetadata)}return n}/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function oe(e,t,n,i){const s=await O(t,C.STREAM_GENERATE_CONTENT,e,!0,JSON.stringify(n),i);return Ie(s)}async function re(e,t,n,i){const o=await(await O(t,C.GENERATE_CONTENT,e,!1,JSON.stringify(n),i)).json();return{response:S(o)}}/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ae(e){if(e!=null){if(typeof e=="string")return{role:"system",parts:[{text:e}]};if(e.text)return{role:"system",parts:[e]};if(e.parts)return e.role?e:{role:"system",parts:e.parts}}}function A(e){let t=[];if(typeof e=="string")t=[{text:e}];else for(const n of e)typeof n=="string"?t.push({text:n}):t.push(n);return Se(t)}function Se(e){const t={role:"user",parts:[]},n={role:"function",parts:[]};let i=!1,s=!1;for(const o of e)"functionResponse"in o?(n.parts.push(o),s=!0):(t.parts.push(o),i=!0);if(i&&s)throw new h("Within a single message, FunctionResponse cannot be mixed with other type of part in the request for sending chat message.");if(!i&&!s)throw new h("No content is provided for sending chat message.");return i?t:n}function Ne(e,t){var n;let i={model:t==null?void 0:t.model,generationConfig:t==null?void 0:t.generationConfig,safetySettings:t==null?void 0:t.safetySettings,tools:t==null?void 0:t.tools,toolConfig:t==null?void 0:t.toolConfig,systemInstruction:t==null?void 0:t.systemInstruction,cachedContent:(n=t==null?void 0:t.cachedContent)===null||n===void 0?void 0:n.name,contents:[]};const s=e.generateContentRequest!=null;if(e.contents){if(s)throw new _("CountTokensRequest must have one of contents or generateContentRequest, not both.");i.contents=e.contents}else if(s)i=Object.assign(Object.assign({},i),e.generateContentRequest);else{const o=A(e);i.contents=[o]}return{generateContentRequest:i}}function Q(e){let t;return e.contents?t=e:t={contents:[A(e)]},e.systemInstruction&&(t.systemInstruction=ae(e.systemInstruction)),t}function Te(e){return typeof e=="string"||Array.isArray(e)?{content:A(e)}:e}/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Z=["text","inlineData","functionCall","functionResponse","executableCode","codeExecutionResult"],xe={user:["text","inlineData"],function:["functionResponse"],model:["text","functionCall","executableCode","codeExecutionResult"],system:["text"]};function Me(e){let t=!1;for(const n of e){const{role:i,parts:s}=n;if(!t&&i!=="user")throw new h(`First content should be with role 'user', got ${i}`);if(!F.includes(i))throw new h(`Each item should include role field. Got ${i} but valid roles are: ${JSON.stringify(F)}`);if(!Array.isArray(s))throw new h("Content should have 'parts' property with an array of Parts");if(s.length===0)throw new h("Each Content should have at least one part");const o={text:0,inlineData:0,functionCall:0,functionResponse:0,fileData:0,executableCode:0,codeExecutionResult:0};for(const a of s)for(const c of Z)c in a&&(o[c]+=1);const r=xe[i];for(const a of Z)if(!r.includes(a)&&o[a]>0)throw new h(`Content with role '${i}' can't contain '${a}' part`);t=!0}}function ee(e){var t;if(e.candidates===void 0||e.candidates.length===0)return!1;const n=(t=e.candidates[0])===null||t===void 0?void 0:t.content;if(n===void 0||n.parts===void 0||n.parts.length===0)return!1;for(const i of n.parts)if(i===void 0||Object.keys(i).length===0||i.text!==void 0&&i.text==="")return!1;return!0}/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const te="SILENT_ERROR";class Le{constructor(t,n,i,s={}){this.model=n,this.params=i,this._requestOptions=s,this._history=[],this._sendPromise=Promise.resolve(),this._apiKey=t,i!=null&&i.history&&(Me(i.history),this._history=i.history)}async getHistory(){return await this._sendPromise,this._history}async sendMessage(t,n={}){var i,s,o,r,a,c;await this._sendPromise;const m=A(t),p={safetySettings:(i=this.params)===null||i===void 0?void 0:i.safetySettings,generationConfig:(s=this.params)===null||s===void 0?void 0:s.generationConfig,tools:(o=this.params)===null||o===void 0?void 0:o.tools,toolConfig:(r=this.params)===null||r===void 0?void 0:r.toolConfig,systemInstruction:(a=this.params)===null||a===void 0?void 0:a.systemInstruction,cachedContent:(c=this.params)===null||c===void 0?void 0:c.cachedContent,contents:[...this._history,m]},g=Object.assign(Object.assign({},this._requestOptions),n);let d;return this._sendPromise=this._sendPromise.then(()=>re(this._apiKey,this.model,p,g)).then(l=>{var f;if(ee(l.response)){this._history.push(m);const E=Object.assign({parts:[],role:"model"},(f=l.response.candidates)===null||f===void 0?void 0:f[0].content);this._history.push(E)}else{const E=y(l.response);E&&console.warn(`sendMessage() was unsuccessful. ${E}. Inspect response object for details.`)}d=l}).catch(l=>{throw this._sendPromise=Promise.resolve(),l}),await this._sendPromise,d}async sendMessageStream(t,n={}){var i,s,o,r,a,c;await this._sendPromise;const m=A(t),p={safetySettings:(i=this.params)===null||i===void 0?void 0:i.safetySettings,generationConfig:(s=this.params)===null||s===void 0?void 0:s.generationConfig,tools:(o=this.params)===null||o===void 0?void 0:o.tools,toolConfig:(r=this.params)===null||r===void 0?void 0:r.toolConfig,systemInstruction:(a=this.params)===null||a===void 0?void 0:a.systemInstruction,cachedContent:(c=this.params)===null||c===void 0?void 0:c.cachedContent,contents:[...this._history,m]},g=Object.assign(Object.assign({},this._requestOptions),n),d=oe(this._apiKey,this.model,p,g);return this._sendPromise=this._sendPromise.then(()=>d).catch(l=>{throw new Error(te)}).then(l=>l.response).then(l=>{if(ee(l)){this._history.push(m);const f=Object.assign({},l.candidates[0].content);f.role||(f.role="model"),this._history.push(f)}else{const f=y(l);f&&console.warn(`sendMessageStream() was unsuccessful. ${f}. Inspect response object for details.`)}}).catch(l=>{l.message!==te&&console.error(l)}),d}}/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function De(e,t,n,i){return(await O(t,C.COUNT_TOKENS,e,!1,JSON.stringify(n),i)).json()}/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Ge(e,t,n,i){return(await O(t,C.EMBED_CONTENT,e,!1,JSON.stringify(n),i)).json()}async function ke(e,t,n,i){const s=n.requests.map(r=>Object.assign(Object.assign({},r),{model:t}));return(await O(t,C.BATCH_EMBED_CONTENTS,e,!1,JSON.stringify({requests:s}),i)).json()}/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ne{constructor(t,n,i={}){this.apiKey=t,this._requestOptions=i,n.model.includes("/")?this.model=n.model:this.model=`models/${n.model}`,this.generationConfig=n.generationConfig||{},this.safetySettings=n.safetySettings||[],this.tools=n.tools,this.toolConfig=n.toolConfig,this.systemInstruction=ae(n.systemInstruction),this.cachedContent=n.cachedContent}async generateContent(t,n={}){var i;const s=Q(t),o=Object.assign(Object.assign({},this._requestOptions),n);return re(this.apiKey,this.model,Object.assign({generationConfig:this.generationConfig,safetySettings:this.safetySettings,tools:this.tools,toolConfig:this.toolConfig,systemInstruction:this.systemInstruction,cachedContent:(i=this.cachedContent)===null||i===void 0?void 0:i.name},s),o)}async generateContentStream(t,n={}){var i;const s=Q(t),o=Object.assign(Object.assign({},this._requestOptions),n);return oe(this.apiKey,this.model,Object.assign({generationConfig:this.generationConfig,safetySettings:this.safetySettings,tools:this.tools,toolConfig:this.toolConfig,systemInstruction:this.systemInstruction,cachedContent:(i=this.cachedContent)===null||i===void 0?void 0:i.name},s),o)}startChat(t){var n;return new Le(this.apiKey,this.model,Object.assign({generationConfig:this.generationConfig,safetySettings:this.safetySettings,tools:this.tools,toolConfig:this.toolConfig,systemInstruction:this.systemInstruction,cachedContent:(n=this.cachedContent)===null||n===void 0?void 0:n.name},t),this._requestOptions)}async countTokens(t,n={}){const i=Ne(t,{model:this.model,generationConfig:this.generationConfig,safetySettings:this.safetySettings,tools:this.tools,toolConfig:this.toolConfig,systemInstruction:this.systemInstruction,cachedContent:this.cachedContent}),s=Object.assign(Object.assign({},this._requestOptions),n);return De(this.apiKey,this.model,i,s)}async embedContent(t,n={}){const i=Te(t),s=Object.assign(Object.assign({},this._requestOptions),n);return Ge(this.apiKey,this.model,i,s)}async batchEmbedContents(t,n={}){const i=Object.assign(Object.assign({},this._requestOptions),n);return ke(this.apiKey,this.model,t,i)}}/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class qe{constructor(t){this.apiKey=t}getGenerativeModel(t,n){if(!t.model)throw new h("Must provide a model name. Example: genai.getGenerativeModel({ model: 'my-model-name' })");return new ne(this.apiKey,t,n)}getGenerativeModelFromCachedContent(t,n,i){if(!t.name)throw new _("Cached content must contain a `name` field.");if(!t.model)throw new _("Cached content must contain a `model` field.");const s=["model","systemInstruction"];for(const r of s)if(n!=null&&n[r]&&t[r]&&(n==null?void 0:n[r])!==t[r]){if(r==="model"){const a=n.model.startsWith("models/")?n.model.replace("models/",""):n.model,c=t.model.startsWith("models/")?t.model.replace("models/",""):t.model;if(a===c)continue}throw new _(`Different value for "${r}" specified in modelParams (${n[r]}) and cachedContent (${t[r]})`)}const o=Object.assign(Object.assign({},n),{model:t.model,tools:t.tools,toolConfig:t.toolConfig,systemInstruction:t.systemInstruction,cachedContent:t});return new ne(this.apiKey,o,i)}}const He={apiKey:"demo-key-not-functional",model:"gemini-1.5-flash",endpoint:"https://generativelanguage.googleapis.com",generationConfig:{temperature:.7,topK:40,topP:.95,maxOutputTokens:8192},rateLimits:{requestsPerMinute:15,requestsPerHour:1500,requestsPerDay:5e4},safetySettings:[{category:"HARM_CATEGORY_HARASSMENT",threshold:"BLOCK_MEDIUM_AND_ABOVE"},{category:"HARM_CATEGORY_HATE_SPEECH",threshold:"BLOCK_MEDIUM_AND_ABOVE"},{category:"HARM_CATEGORY_SEXUALLY_EXPLICIT",threshold:"BLOCK_MEDIUM_AND_ABOVE"},{category:"HARM_CATEGORY_DANGEROUS_CONTENT",threshold:"BLOCK_MEDIUM_AND_ABOVE"}],retryConfig:{maxRetries:3,backoffMultiplier:2,initialDelay:1e3}};class je{constructor(){this.config=He,this.apiKey=this.config.apiKey,this.genAI=null,this.model=null,this.isInitialized=!1,this.rateLimiter={requestsPerMinute:this.config.rateLimits.requestsPerMinute,requestsPerHour:this.config.rateLimits.requestsPerHour,requestsPerDay:this.config.rateLimits.requestsPerDay,currentMinute:{count:0,timestamp:Date.now()},currentHour:{count:0,timestamp:Date.now()},currentDay:{count:0,timestamp:Date.now()}},this.initialize()}async initialize(){try{if(!this.apiKey||this.apiKey==="demo-key-not-functional"||this.apiKey.length<20){console.warn("No valid Gemini API key provided. Service will not be available."),this.isInitialized=!1;return}this.genAI=new qe(this.apiKey),this.model=this.genAI.getGenerativeModel({model:this.config.model,generationConfig:this.config.generationConfig,safetySettings:this.config.safetySettings}),this.isInitialized=!0,console.log("Gemini AI service initialized successfully")}catch(t){console.warn("Failed to initialize Gemini AI service:",t.message),this.isInitialized=!1}}async isAvailable(){if(!this.apiKey||this.apiKey==="demo-key-not-functional"||this.apiKey.length<20||(this.isInitialized||await this.initialize(),!this.isInitialized)||!this.checkRateLimit())return!1;try{const t=await this.model.generateContent("Test");return t&&t.response}catch(t){return console.warn("Gemini availability check failed:",t.message),!1}}checkRateLimit(){const t=Date.now();return t-this.rateLimiter.currentMinute.timestamp>6e4&&(this.rateLimiter.currentMinute={count:0,timestamp:t}),t-this.rateLimiter.currentHour.timestamp>36e5&&(this.rateLimiter.currentHour={count:0,timestamp:t}),t-this.rateLimiter.currentDay.timestamp>864e5&&(this.rateLimiter.currentDay={count:0,timestamp:t}),this.rateLimiter.currentMinute.count<this.rateLimiter.requestsPerMinute&&this.rateLimiter.currentHour.count<this.rateLimiter.requestsPerHour&&this.rateLimiter.currentDay.count<this.rateLimiter.requestsPerDay}incrementRateLimit(){this.rateLimiter.currentMinute.count++,this.rateLimiter.currentHour.count++,this.rateLimiter.currentDay.count++}async analyzeResume(t,n){if(!this.isInitialized||!this.checkRateLimit())throw new Error("Gemini service not available or rate limit exceeded");try{const i=this.buildResumeAnalysisPrompt(t,n),s=await this.model.generateContent(i);this.incrementRateLimit();const r=s.response.text();return this.parseResumeAnalysisResponse(r)}catch(i){throw console.error("Gemini resume analysis failed:",i),new Error(`Resume analysis failed: ${i.message}`)}}async analyzeResumeWithContext(t,n,i,s){if(!this.isInitialized||!this.checkRateLimit())throw new Error("Gemini service not available or rate limit exceeded");try{const o=this.buildContextualAnalysisPrompt(t,n,i,s),r=await this.model.generateContent(o);this.incrementRateLimit();const c=r.response.text();return this.parseContextualAnalysisResponse(c,s)}catch(o){throw console.error("Gemini contextual analysis failed:",o),new Error(`Contextual analysis failed: ${o.message}`)}}async analyzeContent(t){if(!this.isInitialized||!this.checkRateLimit())throw new Error("Gemini service not available or rate limit exceeded");try{const n=await this.model.generateContent(t);return this.incrementRateLimit(),{success:!0,content:n.response.text(),confidence:.9}}catch(n){return console.error("Gemini content analysis failed:",n),{success:!1,error:n.message,confidence:0}}}async extractJobDetails(t,n){if(!this.isInitialized||!this.checkRateLimit())throw new Error("Gemini service not available or rate limit exceeded");try{const i=this.buildJobExtractionPrompt(t,n),s=await this.model.generateContent(i);this.incrementRateLimit();const r=s.response.text();return this.parseJobExtractionResponse(r,n)}catch(i){throw console.error("Gemini job extraction failed:",i),new Error(`Job extraction failed: ${i.message}`)}}async generateCareerRecommendations(t,n){if(!this.isInitialized||!this.checkRateLimit())throw new Error("Gemini service not available or rate limit exceeded");try{const i=this.buildCareerRecommendationPrompt(t,n),s=await this.model.generateContent(i);this.incrementRateLimit();const r=s.response.text();return this.parseCareerRecommendationResponse(r)}catch(i){throw console.error("Gemini career recommendation failed:",i),new Error(`Career recommendation failed: ${i.message}`)}}async generateInterviewQuestions(t,n,i="medium"){if(!this.isInitialized||!this.checkRateLimit())throw new Error("Gemini service not available or rate limit exceeded");try{const s=this.buildInterviewQuestionsPrompt(t,n,i),o=await this.model.generateContent(s);this.incrementRateLimit();const a=o.response.text();return this.parseInterviewQuestionsResponse(a)}catch(s){throw console.error("Gemini interview questions generation failed:",s),new Error(`Interview questions generation failed: ${s.message}`)}}buildResumeAnalysisPrompt(t,n){return`
You are an expert ATS (Applicant Tracking System) analyzer and career consultant. Analyze the following resume against the job description and provide a detailed ATS compatibility score.

RESUME:
${t}

JOB DESCRIPTION:
${n}

Please analyze and provide a JSON response with the following structure:
{
  "overall_score": <number between 0-100>,
  "confidence": <number between 0-1>,
  "pillars": {
    "core_skills": {
      "score": <number between 0-40>,
      "matched": [<array of matched skills>],
      "required_count": <number of required skills>
    },
    "relevant_experience": {
      "score": <number between 0-30>,
      "candidate_years": <number>,
      "jd_years": <number>,
      "evidence": [<array of experience evidence>]
    },
    "tools_methodologies": {
      "score": <number between 0-20>,
      "matched": [<array of matched tools/methodologies>]
    },
    "education_credentials": {
      "score": <number between 0-10>,
      "degree": "<degree level>",
      "notes": "<education notes>"
    }
  },
  "recommendations": [<array of specific improvement recommendations>],
  "errors": [<array of any errors or issues found>]
}

Focus on:
1. Keyword matching between resume and job description
2. ATS-friendly formatting
3. Relevant experience alignment
4. Skills gap analysis
5. Education requirements match
6. Industry-specific terminology usage

Provide actionable recommendations for improving ATS compatibility.
`}buildContextualAnalysisPrompt(t,n,i,s){var o;return`
${i}

RESUME:
${t}

JOB DESCRIPTION:
${n}

JOB DATA:
- Title: ${s.jobTitle||"Not specified"}
- Company: ${s.company||"Not specified"}
- Required Skills: ${((o=s.requiredSkills)==null?void 0:o.join(", "))||"Not specified"}
- Experience Years: ${s.experienceYears||"Not specified"}
- Location: ${s.location||"Not specified"}

Provide a comprehensive analysis in the same JSON format as before, but with enhanced job-specific insights and recommendations tailored to this specific role and company.
`}buildJobExtractionPrompt(t,n){return`
Extract job details from the following HTML content from ${n}:

${t.substring(0,5e3)} // Limit content to avoid token limits

Please extract and return a JSON object with the following structure:
{
  "title": "<job title>",
  "company": "<company name>",
  "location": "<job location>",
  "description": "<job description>",
  "requirements": [<array of job requirements>],
  "skills": [<array of required skills>],
  "experienceYears": <number of years required>,
  "education": "<education requirements>",
  "salary": {
    "min": <minimum salary if mentioned>,
    "max": <maximum salary if mentioned>,
    "currency": "<currency>"
  },
  "benefits": [<array of benefits if mentioned>],
  "jobType": "<full-time/part-time/contract/etc>",
  "remote": <true/false if remote work is mentioned>
}

Focus on extracting:
1. Clear job title and company name
2. Specific technical skills and requirements
3. Years of experience needed
4. Education requirements
5. Job responsibilities and duties
6. Any salary or benefits information
7. Work arrangement (remote, hybrid, on-site)

If any information is not clearly available, use null or empty array as appropriate.
`}buildCareerRecommendationPrompt(t,n){return`
As a career counselor, analyze the user's profile and provide personalized career advancement recommendations for their target role.

USER PROFILE:
${JSON.stringify(t,null,2)}

TARGET ROLE: ${n}

Provide recommendations in JSON format:
{
  "skillsGap": [<array of skills to develop>],
  "learningPath": [
    {
      "skill": "<skill name>",
      "priority": "<high/medium/low>",
      "timeframe": "<estimated time to learn>",
      "resources": [<array of learning resources>]
    }
  ],
  "experienceRecommendations": [<array of experience-building suggestions>],
  "certifications": [<array of relevant certifications>],
  "networkingTips": [<array of networking suggestions>],
  "timeline": "<estimated timeline to reach target role>",
  "nextSteps": [<array of immediate action items>]
}
`}buildInterviewQuestionsPrompt(t,n,i){return`
Generate interview questions for the following job and candidate profile:

JOB DESCRIPTION:
${t}

CANDIDATE PROFILE:
${JSON.stringify(n,null,2)}

DIFFICULTY LEVEL: ${i}

Generate questions in JSON format:
{
  "behavioral": [
    {
      "question": "<question text>",
      "category": "<category>",
      "difficulty": "<easy/medium/hard>",
      "tips": "<tips for answering>"
    }
  ],
  "technical": [
    {
      "question": "<question text>",
      "category": "<category>",
      "difficulty": "<easy/medium/hard>",
      "expectedAnswer": "<brief expected answer outline>"
    }
  ],
  "situational": [
    {
      "question": "<question text>",
      "scenario": "<scenario description>",
      "difficulty": "<easy/medium/hard>",
      "evaluationCriteria": [<array of evaluation points>]
    }
  ]
}

Generate 5 questions of each type, tailored to the specific job and candidate background.
`}parseResumeAnalysisResponse(t){var n,i,s,o,r,a,c,m,p,g,d,l,f,E,N,T,x,M,L,D,G,k,q,H;try{const w=t.match(/\{[\s\S]*\}/);if(!w)throw new Error("No JSON found in response");const u=JSON.parse(w[0]);return{overall_score:Math.max(0,Math.min(100,u.overall_score||0)),confidence:Math.max(0,Math.min(1,u.confidence||.8)),pillars:{core_skills:{score:Math.max(0,Math.min(40,((i=(n=u.pillars)==null?void 0:n.core_skills)==null?void 0:i.score)||0)),matched:Array.isArray((o=(s=u.pillars)==null?void 0:s.core_skills)==null?void 0:o.matched)?u.pillars.core_skills.matched:[],required_count:((a=(r=u.pillars)==null?void 0:r.core_skills)==null?void 0:a.required_count)||0},relevant_experience:{score:Math.max(0,Math.min(30,((m=(c=u.pillars)==null?void 0:c.relevant_experience)==null?void 0:m.score)||0)),candidate_years:((g=(p=u.pillars)==null?void 0:p.relevant_experience)==null?void 0:g.candidate_years)||0,jd_years:((l=(d=u.pillars)==null?void 0:d.relevant_experience)==null?void 0:l.jd_years)||0,evidence:Array.isArray((E=(f=u.pillars)==null?void 0:f.relevant_experience)==null?void 0:E.evidence)?u.pillars.relevant_experience.evidence:[]},tools_methodologies:{score:Math.max(0,Math.min(20,((T=(N=u.pillars)==null?void 0:N.tools_methodologies)==null?void 0:T.score)||0)),matched:Array.isArray((M=(x=u.pillars)==null?void 0:x.tools_methodologies)==null?void 0:M.matched)?u.pillars.tools_methodologies.matched:[]},education_credentials:{score:Math.max(0,Math.min(10,((D=(L=u.pillars)==null?void 0:L.education_credentials)==null?void 0:D.score)||0)),degree:((k=(G=u.pillars)==null?void 0:G.education_credentials)==null?void 0:k.degree)||"Not specified",notes:((H=(q=u.pillars)==null?void 0:q.education_credentials)==null?void 0:H.notes)||""}},recommendations:Array.isArray(u.recommendations)?u.recommendations.slice(0,10):[],errors:Array.isArray(u.errors)?u.errors:[]}}catch(w){throw console.error("Failed to parse Gemini response:",w),new Error("Failed to parse AI response")}}parseContextualAnalysisResponse(t,n){const i=this.parseResumeAnalysisResponse(t);return i.jobSpecific={targetRole:n.jobTitle,targetCompany:n.company,analysisType:"contextual"},i}parseJobExtractionResponse(t,n){try{const i=t.match(/\{[\s\S]*\}/);if(!i)throw new Error("No JSON found in job extraction response");const s=JSON.parse(i[0]);return{title:s.title||"Job Title Not Found",company:s.company||"Company Not Found",location:s.location||"Location Not Specified",description:s.description||"Description not available",requirements:Array.isArray(s.requirements)?s.requirements:[],skills:Array.isArray(s.skills)?s.skills:[],experienceYears:s.experienceYears||0,education:s.education||"Not specified",salary:s.salary||null,benefits:Array.isArray(s.benefits)?s.benefits:[],jobType:s.jobType||"Not specified",remote:s.remote||!1,url:n,extractedAt:new Date}}catch(i){throw console.error("Failed to parse job extraction response:",i),new Error("Failed to parse job extraction response")}}parseCareerRecommendationResponse(t){try{const n=t.match(/\{[\s\S]*\}/);if(!n)throw new Error("No JSON found in career recommendation response");return JSON.parse(n[0])}catch(n){throw console.error("Failed to parse career recommendation response:",n),new Error("Failed to parse career recommendation response")}}parseInterviewQuestionsResponse(t){try{const n=t.match(/\{[\s\S]*\}/);if(!n)throw new Error("No JSON found in interview questions response");return JSON.parse(n[0])}catch(n){throw console.error("Failed to parse interview questions response:",n),new Error("Failed to parse interview questions response")}}getServiceStats(){return{isInitialized:this.isInitialized,rateLimits:{minute:{used:this.rateLimiter.currentMinute.count,limit:this.rateLimiter.requestsPerMinute},hour:{used:this.rateLimiter.currentHour.count,limit:this.rateLimiter.requestsPerHour},day:{used:this.rateLimiter.currentDay.count,limit:this.rateLimiter.requestsPerDay}}}}}const Pe=new je;export{Pe as g};
